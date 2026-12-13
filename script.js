
document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    // ==========================================
    // CẤU HÌNH CHUNG
    // ==========================================

    if ("scrollRestoration" in history) {
        history.scrollRestoration = "manual";
    }

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    // ==========================================
    // LẤY CÁC PHẦN TỬ HTML
    // ==========================================

    const serviceType = document.getElementById("serviceType");
    const provider = document.getElementById("provider");
    const amountInput = document.getElementById("amount");
    const calculateBtn = document.getElementById("calculateBtn");
    const feeResult = document.getElementById("feeResult");

    const resultServiceName =
        document.getElementById("resultServiceName") ||
        document.getElementById("resultService");

    const resultProvider = document.getElementById("resultProvider");
    const resultAmount = document.getElementById("resultAmount");

    const resultRate =
        document.getElementById("resultRate") ||
        document.getElementById("resultPercent");

    const feeAmount =
        document.getElementById("feeAmount") ||
        document.getElementById("resultFee");

    const resultReceive = document.getElementById("resultReceive");

    const newResultButtons = document.getElementById("newResultButtons");
    const newResetBtn = document.getElementById("newResetBtn");
    const resultButtons = document.getElementById("resultButtons");
    const btnTinhLai = document.getElementById("btnTinhLai");

    // ==========================================
    // BẢNG PHÍ
    // 0.06 = 6%
    // ==========================================

    const feeRates = {

        // VÍ TRẢ SAU
        momo: 0.06,
        zalopay: 0.06,
        vnpay: 0.06,
        shopeepay: 0.13,
        tiktokpay: 0.13,
        kredivo: 0.06,
        cake: 0.06,
        muadee: 0.06,
        "viettel-money": 0.06,
        homepaylater: 0.06,
        "home-paylater": 0.06,
        "fe-paylater": 0.06,
        "other-wallet": 0.06,

        // THẺ TÍN DỤNG
        tpbank: 0.05,
        bidv: 0.05,
        hdbank: 0.05,
        liobank: 0.05,
        hdsaison: 0.05,
        "cake-credit": 0.05,
        "other-credit": 0.06
    };

    // ==========================================
    // HÀM FORMAT TIỀN
    // ==========================================

    function formatMoney(value) {
        return (Number(value) || 0)
            .toLocaleString("vi-VN") + " VNĐ";
    }

    // ==========================================
    // LẤY SỐ TIỀN
    // ==========================================

    function getAmount() {
        if (!amountInput) return 0;

        const digits = amountInput.value.replace(/[^\d]/g, "");

        return Number(digits) || 0;
    }

    // ==========================================
    // LẤY TÊN DỊCH VỤ
    // ==========================================

    function getServiceName() {
        if (!serviceType) return "Dịch vụ";

        const value = serviceType.value;

        if (["credit", "the", "card"].includes(value)) {
            return "Thẻ tín dụng";
        }

        return "Ví trả sau";
    }

    // ==========================================
    // LẤY TÊN NHÀ CUNG CẤP
    // ==========================================

    function getProviderName() {
        if (!provider) return "Dịch vụ";

        const option = provider.options[provider.selectedIndex];

        return option
            ? option.textContent.trim()
            : "Dịch vụ";
    }

    // ==========================================
    // TÌM MỨC PHÍ
    // ==========================================

    function getFeeRate() {
        const key = provider ? provider.value : "";

        if (
            Object.prototype.hasOwnProperty.call(
                feeRates,
                key
            )
        ) {
            return feeRates[key];
        }

        return getServiceName() === "Thẻ tín dụng"
            ? 0.06
            : 0.06;
    }

    // ==========================================
    // HIỂN THỊ KẾT QUẢ
    // ==========================================

    function showResult(amount, rate, fee, receive) {

        if (resultServiceName) {
            resultServiceName.textContent = getServiceName();
        }

        if (resultProvider) {
            resultProvider.textContent = getProviderName();
        }

        if (resultAmount) {
            resultAmount.textContent = formatMoney(amount);
        }

        if (resultRate) {
            resultRate.textContent =
                (rate * 100)
                    .toFixed(2)
                    .replace(/\.00$/, "") + "%";
        }

        if (feeAmount) {
            feeAmount.textContent = formatMoney(fee);
        }

        if (resultReceive) {
            resultReceive.textContent = formatMoney(receive);
        }

        if (feeResult) {
            feeResult.classList.remove("hidden");
            feeResult.classList.add("show");

            feeResult.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }

        if (newResultButtons) {
            newResultButtons.classList.add("active");
        }

        if (resultButtons) {
            resultButtons.classList.add("active");
        }
    }

    // ==========================================
    // HÀM TÍNH LẠI
    // ==========================================

    function resetCalculator() {

        if (feeResult) {
            feeResult.classList.remove("show", "active");
            feeResult.classList.add("hidden");
        }

        if (newResultButtons) {
            newResultButtons.classList.remove("active");
        }

        if (resultButtons) {
            resultButtons.classList.remove("active");
        }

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

    // ==========================================
    // FORMAT Ô NHẬP TIỀN
    // ==========================================

    if (amountInput) {

        amountInput.addEventListener("input", function () {

            const digits = this.value.replace(/[^\d]/g, "");

            this.value = digits
                ? Number(digits).toLocaleString("vi-VN")
                : "";

        });

        // Nhấn ENTER để tính phí
        amountInput.addEventListener("keydown", function (event) {

            if (event.key === "Enter" && calculateBtn) {

                event.preventDefault();

                calculateBtn.click();
            }

        });
    }

    // ==========================================
    // THAY ĐỔI LOẠI DỊCH VỤ
    // ==========================================

    if (serviceType && provider) {

        serviceType.addEventListener("change", function () {

            const preferredValue =
                ["credit", "the", "card"].includes(this.value)
                    ? "tpbank"
                    : "momo";

            const preferredOption = provider.querySelector(
                'option[value="' + preferredValue + '"]'
            );

            if (preferredOption) {
                provider.value = preferredValue;
            }

            if (feeResult) {
                feeResult.classList.remove("show", "active");
                feeResult.classList.add("hidden");
            }

            if (newResultButtons) {
                newResultButtons.classList.remove("active");
            }

            if (resultButtons) {
                resultButtons.classList.remove("active");
            }

        });
    }

    // ==========================================
    // NÚT TÍNH PHÍ
    // ==========================================

    if (calculateBtn) {

        calculateBtn.addEventListener("click", function () {

            const amount = getAmount();

            // Kiểm tra số tiền
            if (!amount || amount <= 0) {

                alert("Vui lòng nhập số tiền cần rút.");

                if (amountInput) {
                    amountInput.focus();
                }

                return;
            }

            // Số tiền tối thiểu
            if (amount < 100000) {

                alert("Số tiền tối thiểu là 100.000 VNĐ.");

                return;
            }

            // Tính phí
            const rate = getFeeRate();

            const fee = Math.round(amount * rate);

            const receive = amount - fee;

            // Hiển thị kết quả
            showResult(
                amount,
                rate,
                fee,
                receive
            );

        });
    }

    // ==========================================
    // NÚT TÍNH LẠI
    // ==========================================

    if (newResetBtn) {
        newResetBtn.addEventListener(
            "click",
            resetCalculator
        );
    }

    if (btnTinhLai && btnTinhLai !== newResetBtn) {
        btnTinhLai.addEventListener(
            "click",
            resetCalculator
        );
    }

    // ==========================================
    // LOGO → VỀ ĐẦU TRANG
    // ==========================================

    const logoElements = new Set(
        document.querySelectorAll(".logo, #homeLogo")
    );

    logoElements.forEach(function (logo) {

        logo.addEventListener("click", function (event) {

            event.preventDefault();

            window.scrollTo({
                top: 0,
                left: 0,
                behavior: "smooth"
            });

        });

    });

    // ==========================================
    // MENU LIÊN KẾT TRONG TRANG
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
    // HOÀN TẤT
    // ==========================================

    console.log(
        "MINH HOÀNG VTS - Calculator loaded successfully."
    );

});
