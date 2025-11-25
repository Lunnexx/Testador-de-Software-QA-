// Script simples para destacar o link da página atual no menu
document.addEventListener("DOMContentLoaded", () => {
	const currentPath = window.location.pathname.split("/").pop();
	const navLinks = document.querySelectorAll("nav ul li a");

	navLinks.forEach((link) => {
		const linkPath = link.getAttribute("href");

		// Verifica se o caminho do link corresponde ao nome do arquivo atual
		if (
			linkPath === currentPath ||
			(linkPath === "index.html" && currentPath === "")
		) {
			link.classList.add("active");
		}
	});
});
