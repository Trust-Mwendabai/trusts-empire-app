import React, {useEffect, useRef, useState} from 'react';
import {BackHandler, Linking, Share, StatusBar, StyleSheet} from 'react-native';
import {SafeAreaProvider, SafeAreaView} from 'react-native-safe-area-context';
import {WebView} from 'react-native-webview';

// The whole game ships inside the APK (android/app/src/main/assets/game),
// so it runs fully offline. Progress is kept in the WebView's localStorage,
// and earnings keep growing while the app is closed (the game uses real time).
const GAME = 'file:///android_asset/game/index.html';

// react-native-webview's typings lag behind the newest React Native types,
// so the component is typed loosely here. Runtime behaviour is unchanged.
const Web = WebView as unknown as React.ComponentType<any>;

export default function App() {
  const web = useRef<any>(null);
  const [canBack, setCanBack] = useState(false);

  // Android back button: go back inside the game first, then leave the app.
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (canBack && web.current) {
        web.current.goBack();
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [canBack]);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
        <Web
          ref={web}
          source={{uri: GAME}}
          originWhitelist={['*']}
          javaScriptEnabled
          domStorageEnabled
          allowFileAccess
          allowFileAccessFromFileURLs
          allowUniversalAccessFromFileURLs
          mixedContentMode="always"
          setSupportMultipleWindows={false}
          overScrollMode="never"
          textZoom={100}
          mediaPlaybackRequiresUserAction={false}
          onNavigationStateChange={(s: {canGoBack: boolean}) => setCanBack(s.canGoBack)}
          onShouldStartLoadWithRequest={(req: {url: string}) => {
            // Keep the game inside the app; open outside web links in the browser.
            if (req.url.startsWith('http')) {
              Linking.openURL(req.url);
              return false;
            }
            return true;
          }}
          onMessage={(e: {nativeEvent: {data: string}}) => {
            // The game asks the app to open Android's share sheet.
            try {
              const m = JSON.parse(e.nativeEvent.data);
              if (m && m.t === 'share' && typeof m.text === 'string') {
                Share.share({message: m.text}).catch(() => {});
              }
            } catch {}
          }}
          style={styles.root}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({root: {flex: 1, backgroundColor: '#ffffff'}});
