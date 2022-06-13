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
  for (var i = 1; i < 5; i++) {
    $("#toggleBox_" + i).addClass("hidden");
  }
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


//var html2;
/* 

  html2 = `<span id="ip_${idx}" class="ip">
          <span>${ip}</span> 
          <a href="#none" class="btn-ip-del" onclick="ipDelete(${idx})">
              <img src="../images/icon_close.png" alt="닫기">
          </a>
      </span>`;

  $("#trafficSearchInput").before(html);
  $("#trafficSearchInput").val("");
  $("#ipSearchLogWrap").addClass("hidden");

  $("#trafficSearchInPut").val(); */

$("#trafficSearchInput").keyup(function () {
  var txt = $(this).val();
  console.log(txt);
  for (var i = 0; i < ip.length; i++) {
    console.log(ip[i]);
    console.log(ip[i].indexOf(txt));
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
function listView(){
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
`
  $('#viewCont').html(html);
  $('#btnView_1').addClass('active');
  $('#btnView_2').removeClass('active');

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
  $('#viewCont').html(html);
  $('#btnView_1').removeClass('active');
  $('#btnView_2').addClass('active');
}

//검색상세설정 보기
function FnToggleShowElement(id,ele){
    $(id).toggleClass('display-none')
    $(ele).toggleClass('active')
}

//popup show
function FnPopupShow(idx){
    $('#popup_' + idx).show()
}

//popup close
function FnPopupClose(idx){
    $('#popup_' + idx).hide()

}

//tab
function FnTab(ele,idx){
    $('.btn-tab').removeClass('active')
    $(ele).addClass('active')
    $('.tab').hide()
    $('#tab_' + idx).show()

}