$(function () {


    const music = document.getElementById("game-music");
    const clickSound = document.getElementById("click-sound");

    $("#title-sign")
        .css("cursor", "pointer")
        .on("click", function () {
         

            // play click sound
            if (clickSound) {
                clickSound.currentTime = 0;
              
            }

            // toggle bg music
            if (music.paused) {

                music.play().catch(err => {
                    console.log("music blocked:", err);
                });
            } else {
                music.pause();
            }
        });

    $("overlay").hide();
    $("#HTP-btn").on("click", function() {
          $("#overlay").addClass("show");
        });

        // Close overlay
        $("#close-overlay-btn").on("click", function() {
          $("#overlay").removeClass("show");
        });

        // Start game
        $("#start-game-btn").on("click", function() {
          window.location.href = "start.html"; 
        });
});
