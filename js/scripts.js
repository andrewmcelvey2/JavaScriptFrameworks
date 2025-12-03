$(function () {
    console.log("document is ready!");
    //
    // 1. MAKE Eevee DRAGGABLE
    //
    $("#eevee-pic").draggable({
        containment: "#containment-wrapper",
        scroll: false,
        drag: function () {
            calculateWow(); // live scoring as user drags
        },
        stop: function () {
            calculateWow(); // final update
        }
    });
    //
    // 2. DOGE SCORE CALCULATION
    //
    function calculateWow() {
        var pos = $("#eevee-pic").position();
        // score value based on eevee position
        var score = Math.floor(pos.top + pos.left);
        // update text output box (legacy behavior)
        if (score < 500) {
            $("#wow-output").html('<h2>not much wow (' + score + ')</h2>');
        } else {
            $("#wow-output").html('<h2>so much wow (' + score + ')!!</h2>');
        }
        //
        // ---- NEW GAME UI UPDATES ----
        //
        // Score text
        $("#score-display").text(score);
        // Progress bar (max 1000)
        var percent = Math.min((score / 1000) * 100, 100);
        $("#score-progress").css("width", percent + "%");
        // Status message
        if (score < 0) {
            $("#status-message").text("Eevee is confused... Keep moving to help it find points.");
        }
        else if (score < 300) {
            $("#status-message").text("Eevee is warming up...");
        } else if (score < 600) {
            $("#status-message").text("Wow! Eevee is gaining power!");
        } else if (score < 900) {
            $("#status-message").text("You're doing very good, keep moving Eevee around to reach the maximum!");
        } else {
            $("#status-message").text("EEVEE HAS GAINED MAXIMUM POWER! ￿￿");
        }
    }
});