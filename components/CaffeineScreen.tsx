import { StyleSheet, View } from 'react-native';
import WebView from 'react-native-webview';
import { CAFFEINE_CHART_HTML } from '../lib/caffeineChartHtml';

export function CaffeineScreen() {
  return (
    <View style={styles.root}>
      <WebView
        source={{ html: CAFFEINE_CHART_HTML, baseUrl: 'https://cdnjs.cloudflare.com' }}
        style={styles.webview}
        originWhitelist={['*']}
        scrollEnabled
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#111' },
  webview: { flex: 1, backgroundColor: '#111' },
});
