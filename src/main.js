import "./index.css";

const FAQS = [
	{
		question: "What volunteer opportunities does Soyth offer?",
		answer: "Soyth offers a variety of volunteer opportunities including project management, event organization, community outreach, and technical roles.",
	},
	{
		question: "How do I sign up to volunteer?",
		answer: "You can sign up by visiting our Volunteer page and filling out the application form. Our team will contact you with next steps.",
	},
	{
		question: "Are there remote volunteering options?",
		answer: "Yes, many of our projects and roles can be done remotely. Check the project details for remote availability.",
	},
	{
		question: "What skills do I need to volunteer?",
		answer: "We welcome volunteers with all skill levels. Some roles require specific skills, which will be listed in the opportunity description.",
	},
	{
		question: "Can I volunteer for more than one project?",
		answer: "Absolutely! You can participate in multiple projects as long as you can commit the required time for each.",
	},
	{
		question: "Will I receive a certificate for volunteering?",
		answer: "Yes, Soyth provides certificates of participation and recognition for active volunteers.",
	},
	{
		question: "How are projects selected at Soyth?",
		answer: "Projects are selected based on community needs, impact potential, and available resources. We encourage volunteers to propose new ideas as well.",
	},
	{
		question: "Who can I contact for more information?",
		answer: "You can reach out to our support team via the Contact page or email us at info@soyth.org.",
	},
];

function createFAQElement(faq) {
	const item = document.createElement("div");
	item.className = "faq-item";

	const header = document.createElement("div");
	header.className = "faq-header";

	const trigger = document.createElement("button");
	trigger.className = "faq-trigger";
	trigger.setAttribute("aria-expanded", "false");

	const question = document.createElement("span");
	question.textContent = faq.question;

	const chevron = document.createElement("div");
	chevron.className = "faq-chevron";
	chevron.innerHTML = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="6,9 12,15 18,9"></polyline>
    </svg>
  `;

	trigger.appendChild(question);
	trigger.appendChild(chevron);

	const content = document.createElement("div");
	content.className = "faq-content";
	content.textContent = faq.answer;
	content.style.maxHeight = "0";
	content.style.overflow = "hidden";
	content.style.transition = "max-height 0.2s ease, padding 0.2s ease";
	content.style.padding = "0";

	header.appendChild(trigger);
	item.appendChild(header);
	item.appendChild(content);

	// Add click event
	trigger.addEventListener("click", () => {
		const isExpanded = trigger.getAttribute("aria-expanded") === "true";
		trigger.setAttribute("aria-expanded", !isExpanded);
		if (isExpanded) {
			content.style.maxHeight = "0";
			setTimeout(() => {
				content.style.padding = "0";
			}, 200); // After transition
		} else {
			content.style.padding = "0 1rem 1rem 1rem";
			// Need to wait for padding to be applied before calculating scrollHeight
			requestAnimationFrame(() => {
				content.style.maxHeight = content.scrollHeight + "px";
			});
		}
	});

	return item;
}

function renderFAQs(filteredFaqs) {
	const accordion = document.querySelector(".faq-accordion");
	accordion.innerHTML = "";

	if (filteredFaqs.length === 0) {
		const noResults = document.createElement("p");
		noResults.className = "faq-no-results";
		noResults.textContent = "No questions found.";
		accordion.appendChild(noResults);
	} else {
		filteredFaqs.forEach((faq) => {
			accordion.appendChild(createFAQElement(faq));
		});
	}
}

document.addEventListener("DOMContentLoaded", () => {
	const searchInput = document.querySelector(".faq-search");

	// Initial render
	renderFAQs(FAQS);

	// Search functionality
	searchInput.addEventListener("input", (e) => {
		const query = e.target.value.toLowerCase();
		const filtered = FAQS.filter(
			(faq) =>
				faq.question.toLowerCase().includes(query) ||
				faq.answer.toLowerCase().includes(query)
		);
		renderFAQs(filtered);
	});
});
