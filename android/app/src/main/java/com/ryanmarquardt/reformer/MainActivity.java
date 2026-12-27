package com.ryanmarquardt.reformer;

import android.app.Activity;
import android.graphics.Color;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.view.KeyEvent;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.util.Locale;

/**
 * A full-screen window onto the web page. It has three jobs:
 *   1. Show the page at app_url (res/values/strings.xml).
 *   2. Hand every remote button to the page's window.remote(key) function.
 *   3. Read text out loud when the page calls window.TV.speak(text, wait).
 * The buttons skip the normal browser route on purpose, so there is no cursor
 * and an embedded video can never steal them.
 */
public class MainActivity extends Activity {
    private WebView web;
    private boolean failed;
    private TextToSpeech voice;
    private boolean voiceReady;
    private String firstLine;   // said before the voice had finished loading

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        web = new WebView(this);
        web.setBackgroundColor(Color.rgb(21, 25, 28));
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);                  // keeps your history and settings
        s.setMediaPlaybackRequiresUserGesture(false);  // lets beeps and clips start alone
        web.setWebChromeClient(new WebChromeClient());
        web.addJavascriptInterface(new Tv(), "TV");
        voice = new TextToSpeech(this, status -> runOnUiThread(() -> {
            if (status != TextToSpeech.SUCCESS || voice == null) return;   // no voice on this device: stay silent
            voice.setLanguage(Locale.US);
            voice.setSpeechRate(0.95f);
            voiceReady = true;
            if (firstLine != null) speakNow(firstLine, false);
            firstLine = null;
        }));
        web.setWebViewClient(new WebViewClient() {
            @Override
            public void onReceivedError(WebView v, WebResourceRequest req, WebResourceError err) {
                if (!req.isForMainFrame()) return;
                failed = true;
                v.loadData("<body style='background:#15191c;color:#f4efe6;font:28px sans-serif;padding:60px'>"
                        + "<h1>Can't reach the app</h1><p>Check the Wi-Fi, then press Select to try again.</p>",
                        "text/html", "utf-8");
            }
        });
        setContentView(web);
        load();
    }

    private void speakNow(String text, boolean wait) {
        voice.speak(text, wait ? TextToSpeech.QUEUE_ADD : TextToSpeech.QUEUE_FLUSH, null, "cue");
    }

    /** What the page can call as window.TV. */
    private class Tv {
        @JavascriptInterface
        public void speak(String text, boolean wait) {
            runOnUiThread(() -> {
                if (voiceReady) speakNow(text, wait);
                else firstLine = text;
            });
        }

        @JavascriptInterface
        public void hush() {
            runOnUiThread(() -> {
                firstLine = null;
                if (voiceReady) voice.stop();
            });
        }
    }

    private void load() {
        failed = false;
        web.loadUrl(getString(R.string.app_url));
    }

    private static String keyName(int code) {
        switch (code) {
            case KeyEvent.KEYCODE_DPAD_UP: return "up";
            case KeyEvent.KEYCODE_DPAD_DOWN: return "down";
            case KeyEvent.KEYCODE_DPAD_LEFT: return "left";
            case KeyEvent.KEYCODE_DPAD_RIGHT: return "right";
            case KeyEvent.KEYCODE_DPAD_CENTER:
            case KeyEvent.KEYCODE_ENTER:
            case KeyEvent.KEYCODE_MEDIA_PLAY_PAUSE: return "select";
            case KeyEvent.KEYCODE_BACK: return "back";
            default: return null;
        }
    }

    @Override
    public boolean dispatchKeyEvent(KeyEvent e) {
        final String key = keyName(e.getKeyCode());
        if (key == null) return super.dispatchKeyEvent(e);
        if (e.getAction() != KeyEvent.ACTION_DOWN) return true;

        boolean oneShot = key.equals("select") || key.equals("back");
        if (oneShot && e.getRepeatCount() > 0) return true;

        if (failed) {
            if (key.equals("back")) finish();
            else if (key.equals("select")) load();
            return true;
        }
        web.evaluateJavascript("window.remote ? window.remote('" + key + "') : false", used -> {
            if (key.equals("back") && !"true".equals(used)) finish();
        });
        return true;
    }

    @Override
    protected void onPause() {
        // The page pauses the workout itself when it is hidden.
        if (voiceReady) voice.stop();
        web.onPause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
    }

    @Override
    protected void onDestroy() {
        voiceReady = false;
        voice.shutdown();
        voice = null;
        web.destroy();
        super.onDestroy();
    }
}
