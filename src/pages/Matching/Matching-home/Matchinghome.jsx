import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Matchinghome.scss";
import { getMatchingHome } from "../../../api/matching";
import BottomNav from "../../../components/BottomNav/BottomNav";
import MatchingButton from "../components/MatchingButton";
import MatchingCard from "../components/MatchingCard";
import { toCountText } from "../data/countText";
import logo_matching from "../../../assets/images/Matching/logo_symbol_matching.svg";

const Matchinghome = () => {
  const navigate = useNavigate();
  const location = useLocation();
  // 로그인/회원가입 때 저장한 닉네임
  const nickname = sessionStorage.getItem("nickname");

  // 관계 슬롯 { used, available, total } - 매칭 홈 조회 API
  const [slots, setSlots] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    let latestRequest = 0;
    const loadSlots = async () => {
      const requestId = ++latestRequest;
      try {
        const data = await getMatchingHome();
        if (active && requestId === latestRequest) {
          setSlots(data.relationshipSlots);
          setError("");
        }
      } catch (err) {
        if (active && requestId === latestRequest) setError(err.message);
      }
    };
    const refresh = () => {
      if (document.visibilityState !== "hidden") loadSlots();
    };

    loadSlots();
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    // 상대방이 수락한 경우에도 서버에서 갱신된 슬롯 수를 반영
    const interval = window.setInterval(refresh, 15000);
    return () => {
      active = false;
      window.clearInterval(interval);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [location.key]);

  // 0이면 꽉 찬 화면, 1 이상이면 빈 수정이 있는 화면
  const emptySlotCount = slots?.available;
  const isFull = slots !== null && emptySlotCount === 0;
  const canMatch = slots !== null && !isFull;

  // 사주 매칭 화면으로 이동 (허용 여부는 사주 매칭 화면에서 조회)
  const handleSajuClick = () => {
    navigate("/matching/saju");
  };

  return (
    <div className="page Matchinghome_wrap">
      <div className="matchinghome_top">
        <img src={logo_matching} alt="" />
      </div>
      <div className="matchinghome_main">
        <div className="mh_m_title">
          <p>오늘 {nickname ? `${nickname}님에게는` : "나에게는"}</p>
          <p>어떤 인연이 찾아올까요?</p>
        </div>
        <button
          type="button"
          className="mh_m_crystal"
          onClick={() => navigate("/matching/request")}
        >
          <span>비어있는 수정 {emptySlotCount ?? "…"}개</span>
          <span className="mh_m_arrow" />
        </button>
        <p className="mh_m_desc">
          {error || (slots === null ? "수정 개수를 확인하고 있어요." : isFull
            ? "맺어진 수정에 집중해 주세요"
            : `${toCountText(emptySlotCount)} 수정을 더 찾을 수 있어요.`)}
        </p>
        <MatchingCard
          isFull={isFull}
          disabled={!canMatch}
          onClick={() =>
            canMatch && navigate("/matching/start", { state: { emptySlotCount } })
          }
        />
        <MatchingButton
          label="테마별 수정구함"
          description="카테고리를 선택해 목적에 맞는 수정을 찾아요"
          disabled={!canMatch}
          onClick={() => navigate("/matching/category")}
        />
        <MatchingButton
          label="기운을 보완해 줄 수정구함"
          description="사주를 기반으로 나와 잘 맞는 수정을 찾아요"
          disabled={!canMatch}
          onClick={handleSajuClick}
        />
      </div>
      <BottomNav initialMenu="matching" />
    </div>
  );
};

export default Matchinghome;
