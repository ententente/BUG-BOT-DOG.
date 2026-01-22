--> code für timeframes disappear

<!DOCTYPE html>
<html>
<head>
<style> 
.disappear1 {
  animation: hideAfter 3s forwards;
}
.disappear2 {
  animation: hideAfter 4s forwards;
}
.disappear3 {
  animation: hideAfter 5s forwards;
}

@keyframes hideAfter {
  0% {
    opacity: 1;
    visibility: visible;
  }
  99% {
    opacity: 1;
    visibility: visible;
  }
  100% {
    opacity: 0;
    visibility: hidden;
  }
}
</style>
</head>
<body>
<div class="disappear1">
header</div>

<div class="disappear2">
bild</div>


<div class="disappear3">
ranke</div>

</body>
</html>