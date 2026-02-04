def fuse_probs(p_img: float, p_tab: float, alpha: float = 0.6) -> float:
    p = alpha * p_img + (1.0 - alpha) * p_tab
    return max(0.0, min(1.0, float(p)))
