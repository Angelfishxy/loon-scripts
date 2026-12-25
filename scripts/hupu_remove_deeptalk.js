// 虎扑隐藏深聊：移除底部导航中的「深聊」tab
// 作者: Muse[https://github.com/Angelfishxy/loon-scripts]
let body = $response.body;
try {
  let obj = JSON.parse(body);
  let items = obj && obj.result && obj.result.normals && obj.result.normals.navItems;
  if (Array.isArray(items)) {
    obj.result.normals.navItems = items.filter(function (it) {
      return it.code !== "deeptalk" && it.name !== "深聊";
    });
    body = JSON.stringify(obj);
  }
} catch (e) {}
$done({ body: body });
