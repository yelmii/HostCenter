//로그인 테스트
var userId = "user";
var userPw = "1234";

var adminId = "admin";
var adminPw = "5678";
var thisId;

function FnUserLogin() {
  //대표계정
  if ($("#userId").val() == userId && $("#userPw").val() == userPw) {
    location.href = "./sub/main.html";

    thisId = $("#userId").val();
    for (var i = 0; i <= $(userId).length; i++) {
      FnSetCookie("userId" + i, thisId, 1);
    }
  } else if ($("#userPw").val() == "" && $("#userId").val() == "") {
    $("#userId").addClass("warning");
    $("#userIdWarningMsg").removeClass("display-none");
    $("#userPw").addClass("warning");
    $("#userPwWarningMsg").removeClass("display-none");
  } else if ($("#userPw").val() == "") {
    $("#userPw").addClass("warning");
    $("#userPwWarningMsg").removeClass("display-none");
  } else if ($("#userId").val() == "") {
    $("#userId").addClass("warning");
    $("#userIdWarningMsg").removeClass("display-none");
  } else {
    alert("등록되지 않은 아이디거나 비밀번호가 일치하지 않습니다.");
  }
}
function FnAdminLogin() {
  //관리자계정
  if ($("#adminId").val() == adminId && $("#adminPw").val() == adminPw) {
    location.href = "./sub/main.html";
    thisId = $("#adminId").val();
    for (var i = 0; i <= $(userId).length; i++) {
      FnSetCookie("adminId" + i, thisId, 1);
    }
  } else if ($("#adminPw").val() == "" && $("#adminId").val() == "") {
    $("#adminId").addClass("warning");
    $("#adminIdWarningMsg").removeClass("display-none");
    $("#adminPw").addClass("warning");
    $("#adminPwWarningMsg").removeClass("display-none");
  } else if ($("#adminPw").val() == "") {
    $("#adminPw").addClass("warning");
    $("#adminPwWarningMsg").removeClass("display-none");
  } else if ($("#adminId").val() == "") {
    $("#adminId").addClass("warning");
    $("#adminIdWarningMsg").removeClass("display-none");
  } else {
    alert("등록되지 않은 아이디거나 비밀번호가 일치하지 않습니다.");
  }
}

function removeWarning(ele) {
  $(ele).removeClass("warning");
  $(ele).next().addClass("display-none");
}

function userEnterPress(e) {
  if (e.keyCode == 13) {
    $("#userLoginBtn").click();
  }
}
function adminEnterPress(e) {
  if (e.keyCode == 13) {
    $("#amdinLoginBtn").click();
  }
}

for (var i = 0; i <= $(userId).length; i++) {
  if (FnGetCookie("userId" + i) !== null) {
    var getUserID = FnGetCookie("userId" + i);
    $("#userId").val(getUserID);
  } else if (FnGetCookie("adminId" + i) !== null) {
    $("#adminId").val(getUserID);
  }
}

 // 지금 여기 타는거 맞아요? 모르겠어요 ㅋㅋㅋㅋ 모르면 어떻게해요!! 

//var token = grecaptcha.getResponse();
console.log(token);
/* $.ajax({
  method: "POST",
  url: "https://www.google.com/recaptcha/api/siteverify?secret=6Lf2nrQgAAAAABq1aV2_lxRNMgh-sS0C1z66fyDr&response=" + token,
  dataType: "json",
});
  */



function onSubmit() {
  var v = grecaptcha.getResponse();

  var token = v.length != 0 ?  FnUserLogin() : alert("캡챠인증을 해주세요");
}

function Fntest(){
  // alert("token : " + token);
  // return;
console.log(window.location.origin);
  alert("START");
  $.ajax({
    method: "POST",
    url: "https://www.google.com/recaptcha/api/siteverify",
    data : { "secret" : "6Lf2nrQgAAAAABq1aV2_lxRNMgh-sS0C1z66fyDr", "response" : "" },
    dataType: "json",
    success : function (data){
      // alert(data);
    }
  });
  alert("END");
}