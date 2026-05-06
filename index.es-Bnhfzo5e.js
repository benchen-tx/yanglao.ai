<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Debug</title>
</head>
<body>
<div id="root"></div>
<script>
window.onerror = function(msg, url, line, col, err) {
  document.body.innerHTML = '<pre style="color:red;font-size:14px;padding:20px">ERROR: ' + msg + '\n@ ' + url + ':' + line + ':' + col + '\n' + (err && err.stack || '') + '</pre>';
};
</script>
<script type="module" src="/assets/index-BFSYeizi.js"></script>
<link rel="stylesheet" href="/assets/index-CkGQfc1r.css">
</body>
</html>
