diff --git a/script.js b/script.js
new file mode 100644
index 0000000000000000000000000000000000000000..02a8b3822f6b0bbe1b6c7a200e7fbaa074b8bab4
--- /dev/null
+++ b/script.js
@@ -0,0 +1,15 @@
+const planButton = document.querySelector(".nav-btn");
+const demoButton = document.querySelector(".ghost");
+
+if (planButton) {
+  planButton.addEventListener("click", () => {
+    planButton.textContent = "План создан!";
+    planButton.classList.add("secondary");
+  });
+}
+
+if (demoButton) {
+  demoButton.addEventListener("click", () => {
+    demoButton.textContent = "Демо скоро";
+  });
+}
