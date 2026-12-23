document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    // ==========================================
    // CẤU HÌNH PHÍ (%)
    // ==========================================
    const feeRates = {
        wallet: {
            momo: 6,
            zalopay: 6,
            vnpay: 6,
            shopeepay: 15,
            tiktokpay: 15,
            kredivo: 6,
            cake: 6,
            muadee: 6,
            viettelmoney: 6,
            homepaylater: 6,
            fepaylater: 6,
            otherwallet: 15
        },
        credit: {
            tpbank: 5,
            liobank: 5,
            bidv: 5,
            hdbank: 5,
            hdsaison: 5,
            cake: 5,
            othercredit: 6
        }
    };

    const providers = {
        wallet: [
            "MoMo",
            "ZaloPay",
            "Kredivo",
            "VNPay",
            "Cake",
            "Muadee",
            "Viettel Money",
            "FE PayLater",
            "ShopeePay Later",
            "TikTok Pay Later",
            "Home PayLater",
            "Các ví trả sau khác"
        ],
        credit: [
            "TPBank",
            "Liobank",
            "BIDV",
            "HDBank",
            "HDSaiSon",
            "Cake",
            "Các loại thẻ tín dụng khác"
        ]
    };

    // ==========================================
    // LẤY CÁC PHẦN TỬ HTML
    // ==========================================
    const serviceType = document.getElementById("serviceType");
    const provider = document.getElementById("provider");
    const amountInput = document.getElementById("amount");
    const calculateBtn = document.getElementById("calculateBtn");
    const feeResult = document.getElementById("feeResult");

    const resultService =
        document.getElementById("resultServiceName") ||
        document.getElementById("resultService");

    const resultProvider = document.getElementById("resultProvider");
    const resultAmount = document.getElementById("resultAmount");

    const resultRate =
        document.getElementById("resultRate") ||
        document.getElementById("resultPercent");

    const resultFee =
        document.getElementById("feeAmount") ||
        document.getElementById("resultFee");

    const resultReceive = document.getElementById("resultReceive");

    const newResultButtons = document.getElementById("newResultButtons");
    const newResetBtn = document.getElementById("newResetBtn");
    const resultButtons = document.getElementById("resultButtons");
    const btnTinhLai = document.getElementById("btnTinhLai");

    // ==========================================
    // TIỆN ÍCH
    // ==========================================
    function formatMoney(number) {
        return new Intl.NumberFormat("vi-VN").format(Number(number) || 0);
    }

    function normalizeKey(value) {
        return String(value || "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .replace(/[^a-z0-9]/g, "");
    }

    function getServiceKey() {
        const value = normalizeKey(serviceType ? serviceType.value : "wallet");
        return ["credit", "the", "card"].includes(value) ? "credit" : "wallet";
    }

    function getServiceName() {
        return getServiceKey() === "credit" ? "Thẻ tín dụng" : "Ví trả sau";
    }

    function getProviderName() {
        if (!provider) return "Dịch vụ";
        const option = provider.options[provider.selectedIndex];
        return option ? option.textContent.trim() : provider.value;
    }

    function getAmount() {
        if (!amountInput) return 0;
        return Number(amountInput.value.replace(/[^\d]/g, "")) || 0;
    }

    // ==========================================
    // LẤY MỨC PHÍ
    // ==========================================
    function getFeeRate() {
        const serviceKey = getServiceKey();
        const selected = normalizeKey(provider ? provider.value : "");
        const label = normalizeKey(getProviderName());

        const aliases = {
            wallet: {
                momo: "momo",
                zalopay: "zalopay",
                vnpay: "vnpay",
                shopeepay: "shopeepay",
                shopeepaylater: "shopeepay",
                tiktokpay: "tiktokpay",
                tiktokpaylater: "tiktokpay",
                kredivo: "kredivo",
                cake: "cake",
                muadee: "muadee",
                viettelmoney: "viettelmoney",
                homepaylater: "homepaylater",
                fepaylater: "fepaylater",
                otherwallet: "otherwallet",
                cacvivitrasaukhac: "otherwallet"
            },
            credit: {
                tpbank: "tpbank",
                liobank: "liobank",
                bidv: "bidv",
                hdbank: "hdbank",
                hdsaison: "hdsaison",
                cake: "cake",
                othercredit: "othercredit",
                cacloaith etindungkhac: "othercredit"
            }
        };

        const key =
            aliases[serviceKey][selected] ||
            aliases[serviceKey][label] ||
            (serviceKey === "wallet" ? "otherwallet" : "othercredit");

        return feeRates[serviceKey][key];
    }

    function setText(element, value) {
        if (element) element.textContent = value;
    }

    function hideResult() {
        if (feeResult) {
            feeResult.classList.remove("show");
            feeResult.classList.add("hidden");
        }

        if (newResultButtons) newResultButtons.classList.remove("active");
        if (resultButtons) resultButtons.classList.remove("active");
    }

    // ==========================================
    // CẬP NHẬT DANH SÁCH NHÀ CUNG CẤP
    // ==========================================
    function updateProviders() {
        if (!serviceType || !provider) return;

        const serviceKey = getServiceKey();
        const list = providers[serviceKey];
        const previousValue = normalizeKey(provider.value);

        provider.innerHTML = "";

        list.forEach(function (name) {
            const option = document.createElement("option");
            option.value = name;
            option.textContent = name;
            provider.appendChild(option);
        });

        const matchingOption = Array.from(provider.options).find(function (option) {
            return normalizeKey(option.value) === previousValue ||
                normalizeKey(option.textContent) === previousValue;
        });

        if (matchingOption) {
            provider.value = matchingOption.value;
        } else if (list.length) {
            provider.selectedIndex = 0;
        }
    }

    // ==========================================
    // HIỂN THỊ KẾT QUẢ
    // ==========================================
    function showResult(amount, rate, fee, receive) {
        setText(resultService, getServiceName());
        setText(resultProvider, getProviderName());
        setText(resultAmount, formatMoney(amount) + " VNĐ");
        setText(resultRate, rate + "%");
        setText(resultFee, formatMoney(fee) + " VNĐ");
        setText(resultReceive, formatMoney(receive) + " VNĐ");

        if (feeResult) {
            feeResult.classList.remove("hidden");
            feeResult.classList.add("show");

            setTimeout(function () {
                feeResult.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });
            }, 100);
        }

        if (newResultButtons) newResultButtons.classList.add("active");
        if (resultButtons) resultButtons.classList.add("active");
    }

    // ==========================================
    // ĐỊNH DẠNG Ô NHẬP TIỀN
    // ==========================================
    if (amountInput) {
        amountInput.addEventListener("input", function () {
            const value = this.value.replace(/[^\d]/g, "");
            this.value = value ? formatMoney(Number(value)) : "";
        });

        amountInput.addEventListener("keydown", function (event) {
            if (event.key === "Enter" && calculateBtn) {
                event.preventDefault();
                calculateBtn.click();
            }
        });
    }

    // ==========================================
    // ĐỔI LOẠI DỊCH VỤ
    // ==========================================
    if (serviceType && provider) {
        serviceType.addEventListener("change", function () {
            updateProviders();
            hideResult();
        });
    }

    // ==========================================
    // TÍNH PHÍ
    // ==========================================
    if (calculateBtn) {
        calculateBtn.addEventListener("click", function () {
            const amount = getAmount();

            if (!amount || amount <= 0) {
                alert("Vui lòng nhập số tiền cần rút.");
                if (amountInput) amountInput.focus();
                return;
            }

            if (amount < 100000) {
                alert("Số tiền tối thiểu là 100.000 VNĐ.");
                if (amountInput) amountInput.focus();
                return;
            }

            const rate = getFeeRate();
            const fee = Math.round(amount * rate / 100);
            const receive = amount - fee;

            showResult(amount, rate, fee, receive);
        });
    }

    // ==========================================
    // TÍNH LẠI / ĐẶT LẠI
    // ==========================================
    function resetCalculator() {
        hideResult();

        if (amountInput) {
            amountInput.value = "";
            amountInput.focus();
            amountInput.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }
    }

    window.resetCalculator = resetCalculator;

    [newResetBtn, resultButtons, btnTinhLai].forEach(function (element) {
        if (!element) return;

        if (element.tagName === "BUTTON" || element.tagName === "A") {
            element.addEventListener("click", function (event) {
                if (element.tagName === "A") event.preventDefault();
                resetCalculator();
            });
        }
    });

    // ==========================================
    // LOGO — BẤM ĐỂ VỀ ĐẦU TRANG
    // ==========================================
    const logos = document.querySelectorAll(".logo, #homeLogo");

    logos.forEach(function (logo) {
        logo.addEventListener("click", function (event) {
            if (logo.tagName === "A") event.preventDefault();

            window.scrollTo({
                top: 0,
                left: 0,
                behavior: "smooth"
            });
        });
    });

    // ==========================================
    // MENU — CUỘN ĐẾN KHU VỰC TƯƠNG ỨNG
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener("click", function (event) {
            const targetId = this.getAttribute("href");
            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);
            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });
    });

    // ==========================================
    // TẢI TRANG — VỀ ĐẦU TRANG
    // ==========================================
    if ("scrollRestoration" in history) {
        history.scrollRestoration = "manual";
    }

    window.addEventListener("load", function () {
        setTimeout(function () {
            window.scrollTo({
                top: 0,
                left: 0,
                behavior: "instant"
            });
        }, 50);
    });

    // Khởi tạo danh sách nhà cung cấp.
    updateProviders();

    console.log("MINH HOÀNG VTS - Calculator loaded successfully.");
});
