//메뉴
function navShow(idx) {
  if ($("#nav").hasClass("nav-hide")) {
    slideMenu();
  }
  for (var i = 0; i < 5; i++) {
    $("#dep2_" + i).addClass("hide");
    $("#dep1_" + i).removeClass("active");
  }
  $("#dep2_" + idx).removeClass("hide");
  $("#dep1_" + idx).addClass("active");
}

function slideMenu() {
  $("#navToggleBtn").toggleClass("nav-hide");
  $("#nav").toggleClass("nav-hide");
}

$("#navToggleBtn").click(function () {
  slideMenu();
});

//헤더 퀵메뉴
function toggleBoxBtn(idx) {
  $("#toggleBox_" + idx).toggleClass("hidden");
}

//검색창 ip지우기
function ipDelete(idx) {
  $("#ipBox_" + idx).remove();
}

//ip 검색창
var ip = [
  "11.11.1",
  "12.22.22",
  "23.3.33",
  "34.44.44",
  "35.55.55",
  "76.66.66",
  "77.77.77",
  "88.88.88",
  "99.99.99",
];
var ipListWrap = $("#ipListWrap");

function ipRegistration() {
  for (var i = 0; i <= ip.length - 1; i++) {
    var html = `<li id="ip-${i}-wrap" onclick="createIpBox(${i})"><a href="#none" id="ip-${i}">${ip[i]}</a></li>`;
    $(ipListWrap).append(html);
  }
}
ipRegistration();

$("#trafficSearchInput").keyup(function () {
  var txt = $(this).val();
  console.log(txt);
  for (var i = 0; i < ip.length; i++) {
    //console.log(ip[i]);
    //console.log(ip[i].indexOf(txt));
    if (!ip[i].indexOf(txt) == 0) {
      $("#ip-" + i).remove();
      var createNew = `<li class="create-new-wrap"><a href="#none" class="create-new">create '${txt}'</li>`;

      if ($("#ipListWrap").length == 0) {
        $("#ipListWrap").html(createNew);
      }
    } else if (ip[i].indexOf(txt) == 1 || ip[i].indexOf(txt) == 0) {
      $("#ip-" + i + "-wrap").html(`<a href="#none" id="ip-${i}">${ip[i]}</a>`);
    }
  }
});

function createIpBox(num) {
  var html2;
  html2 = `<span id="ipBox_${num}" class="ip">
          <span>${ip[num]}</span> 
          <a href="#none" class="btn-ip-del" onclick="ipDelete(${num})">
              <img src="../images/icon_close.png" alt="닫기">
          </a>
      </span>`;
  $("#trafficSearchInput").before(html2);
  $("#trafficSearchInput").val("");
  $("#ipSearchLogWrap").addClass("hidden");
}

//검색창 포커스 효과
function inputFocusEffect() {
  $("#ipSearchLogWrap").removeClass("hidden");
  $("#btnSelect").addClass("active");
  $("#ipSearchBar").addClass("focus-border");
}
function inputBlurEffect() {
  $("#btnSelect").removeClass("active");
  $("#ipSearchBar").removeClass("focus-border");
}

//검색창 포커스
$("#trafficSearchInput").on({
  focus: inputFocusEffect,
  blur: inputBlurEffect,
});

//셀렉트버튼 클릭시 검색창 포커스
function FnSelect() {
  if ($("#btnSelect").hasClass("active")) {
    $("#trafficSearchInput").blur(inputBlurEffect());
    $("#ipSearchLogWrap").addClass("hidden");
  } else {
    $("#trafficSearchInput").focus(inputFocusEffect());
  }
}

//보기방식 변경
function listView() {
  var html = `                            <table>
  <colgroup>
  <col width="5%">
  <col width="13.5%">
  <col width="13.5%">
  <col width="13.5%">
  <col width="13.5%">
  <col width="13.5%">
  <col width="13.5%">
  <col width="13.5%">
  </colgroup>
  <thead>
      <tr>
          <th>상태</th>
          <th>호스트</th>
          <th>Tag</th>
          <th>CPU</th>
          <th>Memory</th>
          <th>Disk</th>
          <th>Network Traffic</th>
          <th>Services</th>
      </tr>
  </thead>
  <tbody>
      <tr>
          <td class="text-center">
              <div class="state-circle bg-red"></div>
          </td>
          <td>221.143.23.34</td>
          <td></td>
          <td>
              <div class="progress-bar-wrap">
                  <div class="progress-bar"></div>
                  <span class="progress-text">10%</span>
              </div>
          </td>
          <td>
              <div class="progress-bar-wrap">
                  <div class="progress-bar"></div>
                  <span class="progress-text">10%</span>
              </div>
          </td>
          <td>
              <div class="progress-bar-wrap">
                  <div class="progress-bar"></div>
                  <span class="progress-text">10%</span>
              </div>
          </td>
          <td class="text-left">
              <div class="traffic-wrap mb-4">
                  <span class="traffic-title-in">IN</span>
                  <span>177.79 Mbps</span>
              </div>
              <div class="traffic-wrap">
                  <span class="traffic-title-out">OUT</span>
                  <span>177.79 Mbps</span>
              </div>
          </td>
          <td>
              <div class="services-list">
                  <span>Ping</span>
                  <span>3389</span>
                  <span>80</span>
                  <span>storage</span>

              </div>
          </td>
      </tr>
  </tbody>
</table>
`;
  $("#viewCont").html(html);
  $("#btnView_1").addClass("active");
  $("#btnView_2").removeClass("active");
}

function cardView() {
  var html = `                        <ul class="card-wrap">
  <li class="card">
      <div class="card-top">
          <div class="ip">
              <span class="state-circle bg-red"></span>
              221.143.23.34
          </div>
          <div class="services-list">
              <span>Ping</span>
              <span>3389</span>
              <span>80</span>
              <span>storage</span>
          </div>
      </div>
      <div class="card-middle">
          <div class="traffic-wrap">
              <span class="traffic-title-in">IN</span>
              <span>177.79 Mbps</span>
          </div>
          <div class="traffic-wrap">
              <span class="traffic-title-out">OUT</span>
              <span>177.79 Mbps</span>
          </div>
      </div>
      <div class="progress-bar-wrap">
          <div class="width-10 progress-title">CPU</div>
          <div class="progress-bar-bg">
              <div class="progress-bar"></div>
              <span class="progress-text">10%</span>
          </div>
      </div>
      <div class="progress-bar-wrap">
          <div class="width-10 progress-title">Memory</div>
          <div class="progress-bar-bg">
              <div class="progress-bar"></div>
              <span class="progress-text">10%</span>
          </div>
      </div>
      <div class="progress-bar-wrap">
          <div class="width-10 progress-title">Disk</div>
          <div class="progress-bar-bg">
              <div class="progress-bar"></div>
              <span class="progress-text">10%</span>
          </div>
      </div>
  </li>
  <li class="card">
      <div class="card-top">
          <div class="ip">
              <span class="state-circle bg-red"></span>
              221.143.23.34
          </div>
          <div class="services-list">
              <span>Ping</span>
              <span>3389</span>
              <span>80</span>
              <span>storage</span>
          </div>
      </div>
      <div class="card-middle">
          <div class="traffic-wrap">
              <span class="traffic-title-in">IN</span>
              <span>177.79 Mbps</span>
          </div>
          <div class="traffic-wrap">
              <span class="traffic-title-out">OUT</span>
              <span>177.79 Mbps</span>
          </div>
      </div>
      <div class="progress-bar-wrap">
          <div class="width-10 progress-title">CPU</div>
          <div class="progress-bar-bg">
              <div class="progress-bar"></div>
              <span class="progress-text">10%</span>
          </div>
      </div>
      <div class="progress-bar-wrap">
          <div class="width-10 progress-title">Memory</div>
          <div class="progress-bar-bg">
              <div class="progress-bar"></div>
              <span class="progress-text">10%</span>
          </div>
      </div>
      <div class="progress-bar-wrap">
          <div class="width-10 progress-title">Disk</div>
          <div class="progress-bar-bg">
              <div class="progress-bar"></div>
              <span class="progress-text">10%</span>
          </div>
      </div>
  </li>
  <li class="card">
      <div class="card-top">
          <div class="ip">
              <span class="state-circle bg-red"></span>
              221.143.23.34
          </div>
          <div class="services-list">
              <span>Ping</span>
              <span>3389</span>
              <span>80</span>
              <span>storage</span>
          </div>
      </div>
      <div class="card-middle">
          <div class="traffic-wrap">
              <span class="traffic-title-in">IN</span>
              <span>177.79 Mbps</span>
          </div>
          <div class="traffic-wrap">
              <span class="traffic-title-out">OUT</span>
              <span>177.79 Mbps</span>
          </div>
      </div>
      <div class="progress-bar-wrap">
          <div class="width-10 progress-title">CPU</div>
          <div class="progress-bar-bg">
              <div class="progress-bar"></div>
              <span class="progress-text">10%</span>
          </div>
      </div>
      <div class="progress-bar-wrap">
          <div class="width-10 progress-title">Memory</div>
          <div class="progress-bar-bg">
              <div class="progress-bar"></div>
              <span class="progress-text">10%</span>
          </div>
      </div>
      <div class="progress-bar-wrap">
          <div class="width-10 progress-title">Disk</div>
          <div class="progress-bar-bg">
              <div class="progress-bar"></div>
              <span class="progress-text">10%</span>
          </div>
      </div>
  </li>
  <li class="card">
      <div class="card-top">
          <div class="ip">
              <span class="state-circle bg-red"></span>
              221.143.23.34
          </div>
          <div class="services-list">
              <span>Ping</span>
              <span>3389</span>
              <span>80</span>
              <span>storage</span>
          </div>
      </div>
      <div class="card-middle">
          <div class="traffic-wrap">
              <span class="traffic-title-in">IN</span>
              <span>177.79 Mbps</span>
          </div>
          <div class="traffic-wrap">
              <span class="traffic-title-out">OUT</span>
              <span>177.79 Mbps</span>
          </div>
      </div>
      <div class="progress-bar-wrap">
          <div class="width-10 progress-title">CPU</div>
          <div class="progress-bar-bg">
              <div class="progress-bar"></div>
              <span class="progress-text">10%</span>
          </div>
      </div>
      <div class="progress-bar-wrap">
          <div class="width-10 progress-title">Memory</div>
          <div class="progress-bar-bg">
              <div class="progress-bar"></div>
              <span class="progress-text">10%</span>
          </div>
      </div>
      <div class="progress-bar-wrap">
          <div class="width-10 progress-title">Disk</div>
          <div class="progress-bar-bg">
              <div class="progress-bar"></div>
              <span class="progress-text">10%</span>
          </div>
      </div>
  </li>
</ul>
`;
  $("#viewCont").html(html);
  $("#btnView_1").removeClass("active");
  $("#btnView_2").addClass("active");
}

//검색상세설정 보기
function FnToggleShowElement(id, ele) {
  $(id).toggleClass("display-none");
  $(ele).toggleClass("active");
}

//popup show
function FnPopupShow(idx) {
  $("#popup_" + idx).show();
}

//popup close
function FnPopupClose(idx) {
  $("#popup_" + idx).hide();
}

//tab
function FnTab(ele, idx) {
  $(".btn-tab").removeClass("active");
  $(ele).addClass("active");
  $(".tab").hide();
  $("#tab_" + idx).show();
}

var html = "";
var searchLogWrap = $("#searchLogWrap");
var searchInput = $("#searchInput");

if (localStorage.getItem("searchLog") == null) {
  var searchLogArray = [];
} else {
  var searchLogArray = JSON.parse(localStorage.getItem("searchLog"));
}

//로컬스토리지에 검색어 배열로 저장
function FnSearchLog() {
  var searchLog = $(searchInput).val();

  if (searchLog !== "") {
    if ($(searchLogArray).length >= 9) {
      searchLogArray.splice(10, 1);
      searchLogArray.unshift(searchLog);
    } else {
      searchLogArray.unshift(searchLog);
    }
    localStorage.setItem("searchLog", JSON.stringify(searchLogArray));
  }
  searchLogShow();
  $(searchLogWrap).hide();
  $(searchInput).blur();
}

//로컬스토리지에 저장된 검색어 뿌리기
function searchLogShow() {
  html = ""; //재선언 해야지 html이 비워짐
  if (
    localStorage.getItem("searchLog") == null ||
    localStorage.getItem("searchLog") == "[]"
  ) {
    html += "최근 검색어가 없습니다.";
    $("#noneLog").html(html);
  } else {
    var logArray = JSON.parse(localStorage.getItem("searchLog"));

    logArray.forEach(function (ele) {
      html += `<li class="search-log">
            <a href="#none" class="log-tit" onclick="clickLog(this)">${ele}</a>
            <a href="#none" class="btn-delete" onclick="deleteLog(this)">❌</a>
            </li>`;
    });
    searchLogWrap.html(html);
  }
}
searchLogShow();

//엔터클릭이벤트
function enterClick(e) {
  if (e.keyCode == 13) {
    FnSearchLog();
  }
}

$(searchInput).focus(function (e) {
  $(searchLogWrap).show();
  $(searchInput).val("");
});

$(searchLogWrap).on({
  mouseover: function () {
    $(searchLogWrap).show();
  },
  mouseout: function () {
    if ($(searchInput).focusout()) {
      $(searchLogWrap).hide();
    }
  },
});

// Q) input에 포커스 해제되었을때 검색창 안보이게 하는법
//ul에 마우스가 들어가있는지 확인?

function clickLog(ele) {
  var text = $(ele).html();
  $(searchInput).val(text);
  $(searchLogWrap).hide();
  FnSearchLog();
}

//x버튼 누르면 로컬스토리지 배열에서 삭제
function deleteLog(ele) {
  $(ele).parents("li").remove();
  var thisLog = $(ele).siblings(".log-tit").html();
  var logArray = JSON.parse(localStorage.getItem("searchLog"));
  var index = logArray.indexOf(thisLog);

  logArray.splice(index, 1);
  localStorage.setItem("searchLog", JSON.stringify(logArray));
}

/*
// [오늘하루 보지않기 기능 : 로컬스토리지 이용]
var checkBoxID;
var now = new Date();

//체크박스 체크하면 로컬스토리지에 값 저장
function FnCheckBox(ele) {
  checkBoxID = $(ele).attr("id");
  var saveDate = now.getDate();
  console.log(saveDate);
  if ($(ele).is(":checked")) {
    localStorage.setItem(checkBoxID, saveDate);
  } else {
    localStorage.removeItem(checkBoxID);
  }
}

// Q) 반복문 사용하지 않고 바꿀수있는 방법은?
//스토리지에 데이터 있는지 확인하고 팝업창 보이게/안보이게
for (var i = 0; i < 5; i++) {
  if (localStorage.getItem("popupNoneCheck_" + i) == now.getDate()) {
    $("#popup_" + i).hide();
  } else {
    $("#popup_" + i).show();
  }
}

//날짜가 바뀌면 로컬스토리지 데이터 삭제
for (var i = 0; i < 5; i++) {
  if (localStorage.getItem("popupNoneCheck_" + i) != now.getDate()) {
    localStorage.removeItem("popupNoneCheck_" + i);
  }
}
*/

// [오늘하루 보지않기 기능 : 쿠키 이용]
//쿠키생성
function FnSetCookie(name, value, exp) {
  var date = new Date();
  date.setTime(date.getTime() + exp * 24 * 60 * 1000);
  document.cookie =
    name + "=" + value + ";expires=" + date.toUTCString() + ";path=/";
}

//쿠키확인
function FnGetCookie(name) {
  var value = document.cookie.match("(^|;) ?" + name + "=([^;]*)(;|$)");
  return value ? value[2] : null;
}

//체크하면 쿠키생성
function FnCookiePopup(popupId, checkBoxId) {
  $("#" + popupId).hide();
  if ($("#" + checkBoxId).is(":checked")) {
    FnSetCookie(popupId, "Y", 1);
  }
}

// 쿠키 있는지 확인 후 팝업창 안보이게
function FnCheckCookie(id) {
  if (FnGetCookie(id) == "Y") {
    $("#" + id).hide();
  }
}

/*
FnCheckCookie("popup_1");
FnCheckCookie("popup_2");
*/

var popupList = ["1", "2"];
if (popupList != null && $(popupList).length > 0) {
  for (i = 0; i <= $(popupList).length; i++) {
    FnCheckCookie("popup_" + i);
  }
}

//무한스크롤

function createEle() {
  for (let i = 1; i <= 8; i++) {
    var listWrap = $("#listWrap");
    var listLength = $(listWrap).children().length;
    var html = "";
    html = ` <li>
        <span class="mr-8">05/07 10:00:00</span><span class="inquery-reply bg-red">1</span>
        <div id="list_${1 + listLength}" class="list">
            <div class="list-click-area" onclick="FnToggleShowElement('#listDetail_${
              1 + listLength
            }','#list_${1 + listLength}')">
                <span class="width-10">123456</span>
                <span class="width-10">기술문의</span>
                <span class="width-10">호스팅</span>
                <span class="width-50 weight-500 list-tit">[호스트센터] 안내_${
                  1 + listLength
                } </span>
                <span class="width-10">
                    <span class="round-state bg-green weight-500">처리완료</span>
                </span>
                <span class="width-10"><img src="../images/icon_round_arrow.png"
                        alt="상세보기"></span>

            </div>
            <div id="listDetail_${
              1 + listLength
            }" class="list-detail-wrap display-none">
                <div class="list-detail bg-gray-0">
                    <div class="box">
                        <span class="mr-20">
                            <span class="mr-8">작성자</span>
                        </span>
                        <span class="mr-20">
                            <span class="mr-8">연락처</span>
                            <span class="weight-500">010-0000-0000</span>
                        </span>
                        <span class="mr-20">
                            <span class="mr-8">이메일</span>
                            <span class="weight-500">abc@naver.com</span>
                        </span>
                    </div>
                    <p>이 경고는 호스트센터에서 제공하는 Sophos 안티바이러스 프로그램에 의해 생성되었습니다 아이피 : 221.143.23.53
                        발생내용 : PUA가 감지됨: 'UsersDefaultUserDownloads0110.exe'의 'XMRig
                        Miner' 심각도 수준 : MEDIUM 발생시간 : 2022-05-07 09:57:55 확인 부탁드리며, 기타 다른 문의
                        사항이
                        있으시면 고객센터에서 자세한 안내 및 지원을 받으실 수 있습니다.</p>
                </div>
                <div class="list-answer-area">
                    <p class="list-answer-tit">담당자 답변 <span
                            class="list-answer-sub-tit">*담당자의 답변까지 시간이 걸릴 수 있습니다.</span></p>
                    <div class="talk-area bg-blue-0">
                        <p class="talk-name">담당자 이대범</p>
                        <div class="talk-box-wrap">
                            <p class="talk-box">(주)에이플러스교육원 고객님, 안녕하세요?
                                호스트센터(주) 이대범입니다.

                                221.143.23.50번 서버 sophos 관련 알림 메일안내 드립니다.

                                해당 서버 sophos백신 업데이트로 인한 재부팅작업이 필요한상태입니다.

                                재부팅 가능한 일정 기술지원으로 올려주시면 진행하도록 하겠습니다.

                                확인 부탁드리며, 기타 다른 문의 사항이 있으시면 NMS에서

                                기술문의를 통해 안내 및 지원을 받으실 수 있습니다.

                                현재 코로나19의 확산세로 인하여 엔지니어 직원들의 안전을 위해 재택 근무를 시행함에 따라
                                당분간 최소의 인원만이 IDC에 상주하게 됩니다.

                                시스템장애를 제외한 일반적인 문의는 NMS에서 기술문의를
                                통해 접수해 주셔야만 처리가 가능합니다.
                                숙련된 엔지니어가 접수순으로 실시간 처리해 드리고 있으니 이용에 참고해주시기 바랍니다.

                                코로나19 확산 방지를 위해 불가피한 상황이므로 고객님의 많은 양해를 부탁 드립니다. 감사합니다.</p>
                            <div class="talk-date">01/11 10:00:00</div>
                        </div>

                    </div>
                </div>
                <div class="list-reply bg-gray-1">
                    <div class="reply">
                        <input type="text" class="width-50">
                        <div class="right">
                            <button type="button">댓글등록</button>
                            <input type="file" id="File" hidden>
                            <label for="File" class="btn-basic">파일등록</label>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </li>`;
    $(listWrap).append(html);
    FnStopLoading()
  }
}
createEle();

function FnLoading() {
  var loadingImg = `<li id="loadingImg">로딩중입니다.<li>`;
  $("#listWrap").append(loadingImg);
}

function FnStopLoading() {
  $("#loadingImg").remove();
}

var timer;

$("#scrollWrap").scroll(function () {
  var maxHeight = $("#listWrap").height() + $("#searchForm").height();
  var scrollTop = $("#scrollWrap").outerHeight() + $("#scrollWrap").scrollTop();
  if (maxHeight - 100 <= scrollTop) {
    if (timer) {
      clearTimeout(timer);
    }

    timer = setTimeout(function () {
      console.log("event!");
      FnLoading();
      setTimeout("createEle() ", 2000);
    }, 50);
  }
});
