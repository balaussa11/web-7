$(document).ready(function() {
  console.log("jQuery is ready!");

  // Task 1: Selectors & CSS
  $("#changeText").click(() => $("#para1").text("Text has been changed!"));
  $("#changeHTML").click(() => $(".text").html("<b>HTML content updated!</b>"));
  $("#changeCSS").click(() => $(".text").css({"color": "#e83e8c", "font-size": "18px"}));

  // Task 2: Visibility Methods
  $("#hideBtn").click(() => $("#para2").fadeOut(400));
  $("#showBtn").click(() => $("#para2").fadeIn(400));
  $("#toggleBtn").click(() => $("#para2").fadeToggle(400));

  // Task 3: Fade Methods
  $("#fadeInBtn").click(() => $("#fadeImg").fadeIn(500));
  $("#fadeOutBtn").click(() => $("#fadeImg").fadeOut(500));
  $("#fadeToggleBtn").click(() => $("#fadeImg").fadeToggle(500));

  // Task 4: Slide Methods
  $("#slideUpBtn").click(() => $("#panel").slideUp(500));
  $("#slideDownBtn").click(() => $("#panel").slideDown(500));
  $("#slideToggleBtn").click(() => $("#panel").slideToggle(500));

  // Task 5: Add & Remove Elements
  $("#addItemBtn").click(() => $("#itemList").append("<li>New Item</li>"));
  $("#removeItemBtn").click(() => $("#itemList li:last").remove());

  // Task 6: Modifying Attributes
  $("#changeImgBtn").click(() => $("#attrImg").attr("src", "107.jpg"));
  $("#changeLinkBtn").click(() => $("#myLink").attr("href", "https://google.com").text("Go to Google"));

  // Task 7: Form Interaction
  $("#nameInput").on("input", () => $("#liveName").text($("#nameInput").val()));
  $("#emailInput").on("input", () => $("#liveEmail").text($("#emailInput").val()));

  // Task 8: Basic Animation
  $("#animateBtn").click(() => $("#box").animate({width: "100px", height: "100px", left: "120px"}, 600));

  // Task 9: Sequential Animations
  $("#seqAnimateBtn").click(() => {
    $("#box").animate({left: "200px"}, 500)
             .animate({top: "100px"}, 500)
             .animate({width: "50px", height: "50px"}, 500)
             .animate({left: "0px", top: "0px"}, 500);
  });

  // Task 10: Combined Animation
  $("#combinedAnimateBtn").click(() => {
    $("#box").animate({left: "150px", top: "150px", width: "150px", height: "150px", opacity: 0.5}, 1000)
             .animate({left: "0px", top: "0px", width: "60px", height: "60px", opacity: 1}, 1000);
  });

  // Task 11: Accordion
  $(".accordion h3").click(function() {
    $(this).next(".content").slideToggle(400);
    $(".accordion .content").not($(this).next()).slideUp(400);
  });
});
