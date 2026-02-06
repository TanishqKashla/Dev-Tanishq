// /d:/TANISHQ KASHLA/me/portfolio website/src/app/utils/handleBtnClick.js

export const handleBtnClick = (src, onClickCallback) => (e) => {
    if (src) {
        window.open(src, "_blank");
    }
    if (onClickCallback) {
        onClickCallback(e);
    }
};