// 虎扑底部导航净化：移除「深聊」和「发帖」tab，并重排顺序
// 作者: Muse[https://github.com/Angelfishxy/loon-scripts]
let body = $response.body;
try {
  let obj = JSON.parse(body);
  let items = obj && obj.result && obj.result.normals && obj.result.normals.navItems;
  if (Array.isArray(items)) {
    items = items.filter(function (it) {
      return it.code !== "deeptalk" && it.name !== "深聊" &&
             it.code !== "post" && it.name !== "发帖";
    });
    items.forEach(function (it, i) {
      it.order = i + 1;
    });
    obj.result.normals.navItems = items;
    body = JSON.stringify(obj);
  }
} catch (e) {}
$done({ body: body });
