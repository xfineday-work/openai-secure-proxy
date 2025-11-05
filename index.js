
// iframe 객체에 접근
var f = $('#iframe_id').contents().find('element 속성');
document.getElementById('iframe_id').contentWindow.document.getElementById("element_id")
또는
document.getElementById('iframe_id').contentWindow.document.폼이름.파람이름.value

// iframe 부모 접근
$('#id', parent.document)
$(parent.document)
$(parent.document).find("#contentFrame")
$(parent.document.body).css("width", "50%");


// iframe에서 상위 document size 적용
window.onresize=function(){
	console.log('iframe=resize', window.parent.document.documentElement.clientHeight);
	document.getElementById("pano").style.height=window.parent.document.documentElement.clientHeight+'.px';
}


//  알림창 없이 윈도우 닫기
window.open("about:blank","_self").close();


//  포커스
$(".play").focus().blur();


//포팅 시 마우스 오른쪽 버튼 클릭 불가
if (bolPorted) $("body").contextmenu(function () {return false;});


//	새창 body overflow
var _win=window.open( url, name, 'left='+left+',top='+top+',width='+width+',height='+height+',toolbar='+toolbar_str+',menubar='+menubar_str+',location='+location_str+',status='+status_str+',scrollbars='+scrollbars_str+',resizable='+resizable_str);
$(_win.document).ready(function(){
	setTimeout(function(){
		$(_win.document).contents().find("*").css("overflow", "hidden");
	}, 1000);
});


// 가로 스크롤바 
(function($) { $.fn.hasHorizontalScrollBar = function() { return this.get(0) ? this.get(0).scrollWidth > this.innerWidth() : false; } })(jQuery); 
// 세로 스크롤바 
(function($) { $.fn.hasVerticalScrollBar = function() { return this.get(0) ? this.get(0).scrollHeight > this.innerHeight() : false; } })(jQuery);




//	스페이스 재생/플레이 제어(버튼에 포커스가 없을때만)
  if(getKey==32){
	//  스페이스바 키를 눌렀을때, 포커스가 버튼에 있지 않을 경우에만 실행시키기
	if(document.activeElement.tagName.toLocaleLowerCase()!="button") {
	  (mainVideo.videoDOM.paused) ? mainVideo.videoDOM.play() : mainVideo.videoDOM.pause();
	}
  }

//	랜덤 색상
var randomColor = Math.floor(Math.random()*16777215).toString(16);
//"#"+randomColor


//	팝업 버튼 위치 포인트


//  팝업 위치 생성 :: 검수 용 ctrl + shift + up
if(pageInfo[curChapter][curPage]){
	popUpDebugPoint();
}
function popUpDebugPoint(){

    var _div=$('#popTimePoint');
  
    var _arr=pageInfo[curChapter][curPage];
    $.each(_arr, function(_index, _item){
      if(_item.time){
        var _startTime=secClock(_item.time.split("~")[0]);
        // var _endTime=_item.time.split("~")[1];
        var _percent=_startTime / mainVideo.videoDOM.duration;
        var _point=$('<div class="popPoint" data-time="'+_startTime+'"></div>');
        //  위치, 색상
        var randomColor = Math.floor(Math.random()*16777215).toString(16);
        _point.css({left:(_percent*100)*(277/100), background:"#"+randomColor});
        _div.append( _point );
      };
    });

    //  해당 포인트로 이동
    $(".popPoint").on("click", function(){
        //  해당 시간으로 이동
        mainVideo.videoDOM.currentTime=$(this).attr("data-time");
    });
}

//		CSS
/*
.timeLineWrap > #popTimePoint {
    position: absolute;
    bottom: 27px;
    left: 0px;
    display: none;
}
.timeLineWrap > #popTimePoint[data-show=true] {
    display: block;
}

.timeLineWrap > #popTimePoint > .popPoint {
    position: absolute;
    bottom: -15px;
    background-color: rgb(214 44 13);
    clip-path: polygon(50% 0, 100% 100%, 0 100%);
    transform: rotateX(180deg);
    width: 10px;
    height: 10px;
}
*/

//////////////////////  http://14.63.221.185/trigitcontents/script/xml_script/
//	배열로 #버튼 등 제거하기
var _arr1=[];//	화자
var _arr2=[];//	자막
//	xml 자막 생성 자동
  $.each(_arr1, function(_index, _item){
    addTeller( $("#btn-add-teller-"+(_index+1)) );  //  화자 추가
});

$.each(_arr1, function(_index, _item){
    $(".teller").eq(_index).val(_arr1[_index]);     //  화자
    $(".script").eq(_index).val(_arr2[_index]);     //  자막
    convertScript(_index+1);                        //  내용 필터링
});


//////////////////////  http://14.63.221.185/trigitcontents/script/ver1.0/
//	자동 스크롤 다운
function addTeller(e) {
    console.log("addTeller");
    let cloneObj = $($(e).parent().parent()).clone();
    cloneObj.find(".teller").val("");
    cloneObj.find(".script").val("");
    $($(e).parent().parent()).after(cloneObj);
    BaseController.update();
    $('body, html').animate({scrollTop:$(document).height()}, 800);
}

function addPage() {
    console.log("addPage");
    baseController = new BaseController(new Form(new FormGroup(new Teller(), new Script(), new ButtonContainer())), new ButtonWrapper(), new MenuButton());
    baseController.init();
    BaseController.update();
    $('body, html').animate({scrollTop:$(document).height()}, 800);
}

//////////////////////  파일 다운로드 :: 영상
function mp4Download(_url, _fileName){
    fetch(_url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/mp4',
        },
      })
      .then((response) => response.blob())
      .then((blob) => {
        const url = window.URL.createObjectURL(
          new Blob([blob]),
        );
		//	완료 처리
		//	완료 처리 완료
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute(
          'download',
          _fileName,
        );
        document.body.appendChild(link);
        link.click();
        link.parentNode.removeChild(link);
      });
}


///////////////////////////////////////////////////////////////////////////////	js To Vtt
var str="";
$.each(scriptArrN, function(_index, _item){
    var _time=_item.time;
    var _script=_item.fullScript;

    str+=_time.toString().split(",").join(" --> ")+"\n";
    str+=_script+"\n";
    str+="\n";
    //console.log(_time.toString().split(",").join(" --> "));
    //console.log(_script);
    //console.log("\n");
});

console.log(str);


///////////////////////////////////////////////////////////////////////////////		scale start
//  영상 크기에 맞추기
function scaleChange(_target) {

    //  영상 사이즈
    var SIZE = { width: contentsWidth, height: contentsHeight };
    //  비율 체크
    var SCALE = { x: $(this).width() / SIZE.width, y: $(this).height() / SIZE.height };
    //
    var _cSize, _pos;
    if (SCALE.x > SCALE.y) {
        //  가로가 큰 경우
        _cSize = SIZE.width * SCALE.y;
        _pos = ($(this).width() - _cSize) / 2;
        _target.offset({ left: _pos, top: 0 });
        //
        setTransform(_target, SCALE.y);
    } else {
        //  세로가 큰 경우
        _cSize = SIZE.height * SCALE.x;
        _pos = ($(this).height() - _cSize) / 2;
        _target.offset({ left: 0, top: _pos });
        //
        setTransform(_target, SCALE.x);
    }

}


function setTransform(_target, _scale) {
    _target.css("transform", 'scale(' + _scale + ')');
    _target.css("-webkit-transform", 'scale(' + _scale + ')');
    _target.css("-moz-transform", 'scale(' + _scale + ')');
    _target.css("-o-transform", 'scale(' + _scale + ')');
}
///////////////////////////////////////////////////////////////////////////////		scale End


///////////////////////////////////////////////////////////////////////////////		ebook(국립환경 사용) 경로 설정 start
viewer.js

//4924 Line
///////////////////////////////////////////////////////////////////////// 파일명 수정
file="../"+window.opener.strChapter+".pdf";
///////////////////////////////////////////////////////////////////////////////		ebook(국립환경 사용) 경로 설정 end