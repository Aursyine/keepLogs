console.log("keepLog JavaScript loaded!");
const SUPABASE_URL = "https://alhiaagzjkfyrgugrttr.supabase.co";
const SUPABASE_KEY = "sb_publishable_P7OAIMRHkgn0KtURU2qrGA_88M9XWyf";

const supabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

const form = document.querySelector("form");

form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password
    });

    if (error) {
        alert(error.message);
    } else {
        alert("Login successful!");
        console.log(data.user);
    }
});
