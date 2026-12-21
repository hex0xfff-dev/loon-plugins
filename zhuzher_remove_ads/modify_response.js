let body = $response.body;

if (body) {
  try {
    let obj = JSON.parse(body);

    if (obj.ads && Array.isArray(obj.ads.swiper)) {
      obj.ads.swiper = [];
      // if (Array.isArray(obj.ads.kdIcon)) obj.ads.kdIcon = [];
    }

    if (obj.assets && typeof obj.assets === "object") {
      obj.assets = {};
    }

    if (Array.isArray(obj.benefits)) {
      obj.benefits = [];
    }

    if (obj.homeService && Array.isArray(obj.homeService.homeServiceProducts)) {
      obj.homeService.homeServiceProducts = [];
    }

    $done({ body: JSON.stringify(obj) });
  } catch (e) {
    console.log("zhuzher scirpt error: " + e.message);
    $done({});
  }
} else {
  $done({});
}
