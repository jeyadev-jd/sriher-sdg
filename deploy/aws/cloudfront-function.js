// CloudFront Function (viewer request) for the SDG site on S3 + CloudFront.
// - /about      -> 301 /about/
// - /about/     -> serves /about/index.html
// - /sdg6, /SDG-6 -> 301 /sdg-6/
function handler(event) {
  var req = event.request;
  var uri = req.uri;
  var goal = uri.match(/^\/sdg-?(3|4|5|6|9|13|17)\/?$/i);
  if (goal && uri !== "/sdg-" + goal[1] + "/") {
    return { statusCode: 301, statusDescription: "Moved Permanently", headers: { location: { value: "/sdg-" + goal[1] + "/" } } };
  }
  if (uri.endsWith("/")) {
    req.uri = uri + "index.html";
  } else if (uri.lastIndexOf(".") < uri.lastIndexOf("/")) {
    return { statusCode: 301, statusDescription: "Moved Permanently", headers: { location: { value: uri + "/" } } };
  }
  return req;
}
