document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", function() {
  var homepage = document.getElementById("homepage");
  var projectHorizontal = document.getElementById("project-horizontal");
  var projectSlider = document.getElementById("project-slider");
  var imagesHomepage = [
    {src: 'web/1.jpg', width: 2488, height: 3175, blur: 'data:image/jpeg;base64,/9j/2wBDAAgMDA4MDhAQEBAQEBMSExQUFBMTExMUFBQVFRUZGRkVFRUUFBUVGBgZGRscGxoaGRocHB4eHiQkIiIqKiszMz7/xABlAAACAwEBAAAAAAAAAAAAAAAHBgABAwIFAQEAAAAAAAAAAAAAAAAAAAAAEAACAQMDAwMFAQEAAAAAAAABAhEhAwAxEkFRBAUyImETgXFSFKEzEQEAAAAAAAAAAAAAAAAAAAAA/8AAEQgAGAATAwESAAISAAMSAP/aAAwDAQACEQMRAD8A9bzpb+pVFVZV3QASB+D110Pp0yebCnuiN0EWw3FdoJO2kzUaYALRubXXZG9FpAHp6H/TSBEZyqksI1G0kjn29CK0E0B0jADQXWcBg2346EUIrB1y2gEyhB6AUwAZPM2b1zuw6W7rKAgJS276gzACkHiTNMfecABa3YXwDFq9P02aFV53KBAU1Ab9QNa/OFMa4ADAWO7j/i559ymRPBlZpp9sIj+o4Af/2Q=='},
    {src: 'web/2.jpg', width: 1350, height: 2000, blur: 'data:image/jpeg;base64,/9j/2wBDAAgMDA4MDhAQEBAQEBMSExQUFBMTExMUFBQVFRUZGRkVFRUUFBUVGBgZGRscGxoaGRocHB4eHiQkIiIqKiszMz7/xAB+AAEBAAAAAAAAAAAAAAAAAAAEBgEBAQEBAAAAAAAAAAAAAAAABAUDAhAAAQMCAwcFAQEAAAAAAAAAAQIDEQAFBCESBjEycmFRQaHBsdGRYiMRAAEDAwIEAgsBAAAAAAAAAAERAgAEAxIxIQVBcYFh4ZFyobIUE0JR8WIjIv/AABEIABgAEAMBEgACEgADEgD/2gAMAwEAAhEDEQA/ALu6XQ29KCG0ulerIuhvhjuDO+ojalz/AEwg7B0/pR9VXo6Q1bnDLHEDfEu16S/wFq/EH1B70JevCyASFXxSDrdw3vKq3XheOdU2tlLUJ1DS6HPMZwBUXs8ucS6f4T6k1CraMUmH9M8svoLURPuSusq8c2uWh+pPpPlFWb/zstkROa6wlCEa/rCXBBxJQVqUopBAkmQOk0jEcY5T8UCgqblNng4DJFUAgp7YKzz7RN5oeizR8LbgvCOLUiMwJChllPmetKZ3q5fYUjiFQ+ouNc/HZqf5CDU+Jg6jWc2GBjSAuvP8TS3pP//Z'},
    {src: 'web/3.jpg', width: 1350, height: 1820, blur: 'data:image/jpeg;base64,/9j/2wBDAAgMDA4MDhAQEBAQEBMSExQUFBMTExMUFBQVFRUZGRkVFRUUFBUVGBgZGRscGxoaGRocHB4eHiQkIiIqKiszMz7/xABdAAADAQEAAAAAAAAAAAAAAAAFAQACBwEBAQEAAAAAAAAAAAAAAAAAAAECEAABBAICAwEBAAAAAAAAAAABAhEAAyExURIEcUEjgREBAAAAAAAAAAAAAAAAAAAAAP/AABEIABgAEgMBEgACEgADEgD/2gAMAwEAAhEDEQA/AO13WipClEaD5IA9Qb5JFx/MpWUOFJOiS2DxrecTIoK1q7pBIYkAkcQJ4VC67b1EByU9A5ASjoMNnJUD8biFAemc/WkAaYO/8lCgSQ3tmjkAUUAP/9k='},
    {src: 'web/4.jpg', width: 1350, height: 2000, blur: 'data:image/jpeg;base64,/9j/2wBDAAgMDA4MDhAQEBAQEBMSExQUFBMTExMUFBQVFRUZGRkVFRUUFBUVGBgZGRscGxoaGRocHB4eHiQkIiIqKiszMz7/xABQAAEBAQAAAAAAAAAAAAAAAAABAgcBAQEBAAAAAAAAAAAAAAAAAAABAhABAQEAAAAAAAAAAAAAAAAAAAEREQEAAAAAAAAAAAAAAAAAAAAA/8AAEQgAGAAQAwESAAISAAMSAP/aAAwDAQACEQMRAD8Ax8NCBAAcNAAoAf/Z'},
    {src: '5.jpg', width: 1080, height: 1600, blur: 'data:image/jpeg;base64,/9j/2wBDAAgMDA4MDhAQEBAQEBMSExQUFBMTExMUFBQVFRUZGRkVFRUUFBUVGBgZGRscGxoaGRocHB4eHiQkIiIqKiszMz7/xABjAAEBAQAAAAAAAAAAAAAAAAAGAgcBAQEBAQAAAAAAAAAAAAAAAAABAgMQAAEEAAMHBQEAAAAAAAAAAAEDAhEAMQUEIXGBErFRIhNhwUHxIxEBAAAAAAAAAAAAAAAAAAAAAP/AABEIABgAEAMBEgACEgADEgD/2gAMAwEAAhEDEQA/ANKRb/Nk7Dyt6Utr8udmCaLmrKo+mzYGGJkDH3EXoMhco2WOHdp6Ubl+VO0aKirl1lXKIFpDjIEiZAP3xoEK2GEwIA8fiz33Wgq04KfKcMOH5ZSwO+wB/9k='}
  ];

  if (homepage) {
    var img = document.createElement('img');
    var i = Math.floor(Math.random() * (imagesHomepage.length - 0.5));
    img.className = "blur-up";
    img.width = imagesHomepage[i].width;
    img.height = imagesHomepage[i].height;
    img.style.backgroundImage = "url(" + imagesHomepage[i].blur + ")";
    img.src = imagesHomepage[i].src;
    homepage.appendChild(img);
  }

  if (projectSlider) {
    var current = 0;
    var ul = document.getElementById("project-slider-ul");
    var items = document.querySelectorAll("#project-slider-ul li");
    var arrowLeft = document.querySelector(".arrow-left");
    var arrowRight = document.querySelector(".arrow-right");

    ul.addEventListener("click", function() {
      if (current == items.length - 1) {
        items[current].classList.remove("active");
        items[0].classList.add("active");
        current = 0;
      } else {
        items[current].classList.remove("active");
        items[current + 1].classList.add("active");
        current = current + 1;
      }
    });

    arrowLeft.addEventListener("click", function() {
      if (current == 0) {
        items[0].classList.remove("active");
        items[items.length - 1].classList.add("active");
        current = items.length - 1;
      } else {
        items[current].classList.remove("active");
        items[current - 1].classList.add("active");
        current = current - 1;
      }
    });

    arrowRight.addEventListener("click", function() {
      if (current == items.length - 1) {
        items[current].classList.remove("active");
        items[0].classList.add("active");
        current = 0;
      } else {
        items[current].classList.remove("active");
        items[current + 1].classList.add("active");
        current = current + 1;
      }
    });
  }

  // window.addEventListener("resize", handleResize);

  // var img = document.querySelectorAll('img');
  // var int = setInterval(function() {
  //   if (img[img.length - 1].getBoundingClientRect().width) {
  //     clearInterval(int);
  //     handleResize();
  //   }
  // }, 100);

  // function handleResize() {
  //   var wWidth = window.innerWidth;
  //   if (projectHorizontal && wWidth > 600) {
  //     var img = document.querySelectorAll('img');
  //     var sliderWidth = 0;

  //     var int = setInterval(function() {
  //       if (img[img.length - 1].getBoundingClientRect().width) {
  //         clearInterval(int);

  //         for (var i = img.length - 1; i >= 0; i--) {
  //           var imgWidth = img[i].getBoundingClientRect().width;
  //           sliderWidth = sliderWidth + imgWidth + 60;
  //         }
  //         projectHorizontal.style.width = sliderWidth + 'px';
  //       }
  //     }, 100);
  //   } else {
  //     projectHorizontal.style.width = 'auto';
  //   }
  // }
  handleResize();

  function handleResize() {
    var wWidth = window.innerWidth;
    if (projectHorizontal && wWidth > 600) {
      var img = document.querySelectorAll('img');

      var int = setInterval(function() {
        var sliderWidth = 0;
        for (var i = img.length - 1; i >= 0; i--) {
          var imgWidth = img[i].getBoundingClientRect().width;
          console.log(imgWidth);
          sliderWidth = sliderWidth + imgWidth;
        }
        projectHorizontal.style.width = sliderWidth + 262 + 'px';
      }, 1000);
    }
  }
});

document.addEventListener("DOMContentLoaded", function() {
  document.querySelectorAll(".video-wrapper").forEach(function(wrapper) {
    var video = wrapper.querySelector("video");
    var button = wrapper.querySelector(".video-play");

    button.addEventListener("click", function() {
      if (video.paused) {
        video.play();
      } else {
        video.pause();
      }
    });
    video.addEventListener("play", function() {
      wrapper.classList.add("playing");
      button.setAttribute("aria-label", "Pause video");
    });
    video.addEventListener("pause", function() {
      wrapper.classList.remove("playing");
      button.setAttribute("aria-label", "Play video");
    });
  });
});

// show a blurred preview until the full image is ready
document.addEventListener("DOMContentLoaded", function() {
  document.querySelectorAll("img.blur-up").forEach(function(img) {
    function reveal() {
      img.classList.add("loaded");
    }
    function decodeAndReveal() {
      if (img.decode) {
        img.decode().then(reveal, reveal);
      } else {
        reveal();
      }
    }
    if (img.complete && img.naturalWidth) {
      decodeAndReveal();
    } else {
      img.addEventListener("load", decodeAndReveal);
      img.addEventListener("error", reveal);
    }
  });
});
