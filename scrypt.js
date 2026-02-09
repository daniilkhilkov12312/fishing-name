diff --git a/script.js b/script.js
new file mode 100644
index 0000000000000000000000000000000000000000..f3d5a76542dfb6561453774055dad6f9ac6f2f7c
--- /dev/null
+++ b/script.js
@@ -0,0 +1,11 @@
+const planButton = document.querySelector(".nav-btn");
+const demoButton = document.querySelector(".ghost");
+
+planButton.addEventListener("click", () => {
+  planButton.textContent = "План создан!";
+  planButton.classList.add("secondary");
+});
+
+demoButton.addEventListener("click", () => {
+  demoButton.textContent = "Демо скоро";
+});
