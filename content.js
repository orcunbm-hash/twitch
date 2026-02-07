(() => {
  const LOG_PREFIX = '[Twitch Auto Collector]';
  const CLAIM_INTERVAL_MS = 20_000;

  const selectors = {
    channelPointsClaimButton: 'button[aria-label="Claim Bonus"], button[aria-label="Bonus talep et"], .claimable-bonus__icon',
    dropsClaimButton: 'a[href*="/drops/inventory"]'
  };

  const safeClick = (element) => {
    if (!element) return false;
    const target = element.closest('button, a') || element;
    if (target instanceof HTMLElement && target.offsetParent !== null) {
      target.click();
      return true;
    }
    return false;
  };

  const claimChannelPoints = () => {
    const claimButton = document.querySelector(selectors.channelPointsClaimButton);
    if (safeClick(claimButton)) {
      console.info(`${LOG_PREFIX} Kanal puanı bonusu talep edildi.`);
    }
  };

  const claimDrops = () => {
    const inventoryLink = document.querySelector(selectors.dropsClaimButton);
    if (inventoryLink && inventoryLink.href.includes('/drops/inventory')) {
      console.info(`${LOG_PREFIX} Drops envanter bağlantısı bulundu. Envanteri kontrol edin.`);
    }
  };

  const runCollectors = () => {
    claimChannelPoints();
    claimDrops();
  };

  const init = async () => {
    const data = await chrome.storage.local.get({ enabled: true });
    if (!data.enabled) {
      console.info(`${LOG_PREFIX} Devre dışı bırakıldı.`);
      return;
    }

    runCollectors();
    setInterval(runCollectors, CLAIM_INTERVAL_MS);
    console.info(`${LOG_PREFIX} Başlatıldı.`);
  };

  init().catch((error) => {
    console.error(`${LOG_PREFIX} Başlatma hatası`, error);
  });
})();
