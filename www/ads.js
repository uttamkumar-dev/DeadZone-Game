document.addEventListener('deviceready', async () => {
  try {
    const { AdMob } = Capacitor.Plugins;
    await AdMob.initialize({ initializeForTesting: true });
    await AdMob.showBanner({ adId: 'ca-app-pub-3940256099942544/6300978111', adSize: 'BANNER', position: 'TOP_CENTER', margin: 45 });
  } catch (e) {}
});
window.showRewardedAd = async (onReward) => {
  try {
    const { AdMob } = Capacitor.Plugins;
    await AdMob.prepareRewardVideoAd({ adId: 'ca-app-pub-3940256099942544/5224354917' });
    await AdMob.showRewardVideoAd();
    onReward();
  } catch (e) { onReward(); }
};
