const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");

burger.addEventListener("click", () => {
    burger.classList.toggle("active");
    navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        burger.classList.remove("active");
        navLinks.classList.remove("open");
    });
});

const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
} else {
    revealEls.forEach((el) => el.classList.add("visible"));
}

const faqItems = document.querySelectorAll(".faq-item");
faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    question.addEventListener("click", () => {
        const isOpen = item.classList.contains("open");
        faqItems.forEach((other) => {
            other.classList.remove("open");
            other.querySelector(".faq-answer").style.maxHeight = null;
        });
        if (!isOpen) {
            item.classList.add("open");
            answer.style.maxHeight = answer.scrollHeight + "px";
        }
    });
});

window.addEventListener("resize", () => {
    document.querySelectorAll(".faq-item.open").forEach((item) => {
        const answer = item.querySelector(".faq-answer");
        answer.style.maxHeight = answer.scrollHeight + "px";
    });
});

let priceCounted = false;
const priceBox = document.querySelector(".price-box");
if (priceBox && "IntersectionObserver" in window) {
    const priceObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    priceBox.classList.add("visible");
                    countPrice();
                    priceObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.5 }
    );
    priceObserver.observe(priceBox);
}

function countPrice() {
    if (priceCounted) return;
    priceCounted = true;
    const priceValue = document.getElementById("priceValue");
    if (!priceValue) return;
    const target = 1000;
    const duration = 1200;
    const start = performance.now();

    function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        priceValue.textContent = Math.round(eased * target).toLocaleString("ru-RU") + " ₽";
        if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
}

const copyContact = document.getElementById("copyContact");
const toast = document.createElement("div");
toast.className = "toast";
toast.textContent = "Контакт скопирован: @username000228";
document.body.appendChild(toast);

let toastTimer;
function showToast() {
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

if (copyContact) {
    copyContact.addEventListener("click", () => {
        navigator.clipboard
            .writeText("@username000228")
            .then(showToast)
            .catch(() => {
                const textarea = document.createElement("textarea");
                textarea.value = "@username000228";
                textarea.style.position = "fixed";
                textarea.style.opacity = "0";
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand("copy");
                textarea.remove();
                showToast();
            });
    });
}

const backToTop = document.getElementById("backToTop");
if (backToTop) {
    window.addEventListener("scroll", () => {
        backToTop.classList.toggle("show", window.scrollY > 600);
    });
    backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

const sections = document.querySelectorAll("section[id]");
const navAnchors = document.querySelectorAll(".nav-links a[data-nav]");
let scrollTicking = false;
window.addEventListener("scroll", () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
        let current = "";
        sections.forEach((section) => {
            if (section.getBoundingClientRect().top <= 130) {
                current = section.id;
            }
        });
        navAnchors.forEach((anchor) => {
            anchor.classList.toggle("active", anchor.getAttribute("href") === "#" + current);
        });
        scrollTicking = false;
    });
});

const galleryImgs = document.querySelectorAll(".gallery img");
const lightbox = document.createElement("div");
lightbox.className = "lightbox";
lightbox.innerHTML = '<img src="" alt="">';
document.body.appendChild(lightbox);

galleryImgs.forEach((img) => {
    img.addEventListener("click", () => {
        lightbox.querySelector("img").src = img.src;
        lightbox.classList.add("open");
    });
});

lightbox.addEventListener("click", () => {
    lightbox.classList.remove("open");
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        lightbox.classList.remove("open");
        navLinks.classList.remove("open");
        burger.classList.remove("active");
    }
});
