package com.shiba.ai;
import android.app.Activity;
import android.content.SharedPreferences;
import android.hardware.Sensor;
import android.hardware.SensorEvent;
import android.hardware.SensorEventListener;
import android.hardware.SensorManager;
import android.os.Bundle;
import android.webkit.JavascriptInterface;
import android.webkit.WebSettings;
import android.webkit.WebView;
public class MainActivity extends Activity implements SensorEventListener {
    WebView web;
    SharedPreferences prefs;
    int todaySteps = 0;
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        prefs = getSharedPreferences("steps", MODE_PRIVATE);
        if (android.os.Build.VERSION.SDK_INT >= 29) {
            requestPermissions(new String[]{"android.permission.ACTIVITY_RECOGNITION"}, 1);
        }
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        web.addJavascriptInterface(new Bridge(), "AndroidSteps");
        web.loadUrl("file:///android_asset/index.html");
        setContentView(web);
        SensorManager sm = (SensorManager) getSystemService(SENSOR_SERVICE);
        Sensor sensor = sm.getDefaultSensor(Sensor.TYPE_STEP_COUNTER);
        if (sensor != null) sm.registerListener(this, sensor, SensorManager.SENSOR_DELAY_NORMAL);
    }
    public void onSensorChanged(SensorEvent e) {
        int total = (int) e.values[0];
        int baseline = prefs.getInt("baseline", -1);
        if (baseline < 0 || total < baseline) {
            baseline = total;
            prefs.edit().putInt("baseline", baseline).apply();
        }
        todaySteps = total - baseline;
    }
    public void onAccuracyChanged(Sensor s, int a) {}
    public class Bridge {
        @JavascriptInterface public int getSteps() { return todaySteps; }
        @JavascriptInterface public void resetSteps() {
            int baseline = prefs.getInt("baseline", 0) + todaySteps;
            prefs.edit().putInt("baseline", baseline).apply();
            todaySteps = 0;
        }
    }
}
