import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { withdrawUser } from "../../../../api/mypage";
import MypageHeader from "../../components/MypageHeader";
import "./Withdraw.scss";
import check_icon from "../../../../assets/images/Mypage/check_icon_2.svg";

const reasons = [
  "원하는 인연을 찾았어요",
  "매칭이 잘 안 돼요",
  "앱을 잘 안 쓰게 돼요",
  "기타",
];

const Withdraw = () => {
  const navigate = useNavigate();
  const [selectedReason, setSelectedReason] =
    useState("원하는 인연을 찾았어요");
  const [isAgreed, setIsAgreed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const nickname = sessionStorage.getItem("nickname");

  const handleWithdraw = async () => {
    if (!isAgreed || isLoading) return;

    const accessToken = sessionStorage.getItem("accessToken");

    if (!accessToken) return;

    try {
      setIsLoading(true);

      await withdrawUser(accessToken);

      sessionStorage.removeItem("accessToken");
      sessionStorage.removeItem("refreshToken");
      sessionStorage.removeItem("nickname");

      navigate("/login", { replace: true });
    } catch (error) {
      console.error("회원 탈퇴 실패:", error);
      alert(error.message || "회원 탈퇴에 실패했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="page Withdraw_wrap">
      <div className="withdraw_top">
        <MypageHeader title="회원 탈퇴" onBack={() => navigate("/mypage")} />
      </div>

      <div className="withdraw_main">
        <div className="withdraw_info">
          <h2>{nickname || "회원"}님, 정말 떠나시나요?</h2>
          <p>탈퇴하면 아래 정보가 모두 삭제되고 복구할 수 없어요.</p>
        </div>

        <div className="withdraw_reason">
          <p>떠나는 이유를 알려주세요 (선택)</p>
          <div className="withdraw_reason_list">
            {reasons.map((reason) => (
              <button
                key={reason}
                type="button"
                className={selectedReason === reason ? "selected" : ""}
                aria-pressed={selectedReason === reason}
                onClick={() => setSelectedReason(reason)}
              >
                {reason}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="withdraw_bottom">
        <label className="withdraw_agree">
          <input
            type="checkbox"
            checked={isAgreed}
            onChange={(e) => setIsAgreed(e.target.checked)}
          />
          <span className="withdraw_checkbox">
            {isAgreed && <img src={check_icon} alt="" />}
          </span>
          <span>안내를 모두 확인했고, 삭제에 동의해요</span>
        </label>

        <button
          type="button"
          className="withdraw_button"
          onClick={handleWithdraw}
          disabled={!isAgreed || isLoading}
        >
          {isLoading ? "탈퇴 처리 중..." : "탈퇴하기"}
        </button>
      </div>
    </div>
  );
};

export default Withdraw;
