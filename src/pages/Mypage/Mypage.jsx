import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  getMypage,
  getWalletTransactions,
  getBlockedUsers,
} from "../../api/mypage";
import { logout } from "../../api/auth";
import "./Mypage.scss";
import MenuItem from "./components/MenuItem";
import LogoutModal from "./components/LogoutModal";
import BottomNav from "../../components/BottomNav/BottomNav";
import profile_icon from "../../assets/images/Mypage/profile_icon.svg";
import sujeonggu from "../../assets/images/Mypage/sujeonggu.svg";
import next_btn from "../../assets/images/Mypage/next_btn.svg";
import notice_icon from "../../assets/images/Mypage/notice_icon.svg";
import block_icon from "../../assets/images/Mypage/block_icon.svg";
import matchingInfo_icon from "../../assets/images/Mypage/matchinginfo_icon.svg";
import contact_icon from "../../assets/images/Mypage/contact_icon.svg";

const Mypage = () => {
  const navigate = useNavigate();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [mypageData, setMypageData] = useState(null);
  const [loadErrors, setLoadErrors] = useState({});

  useEffect(() => {
    let ignore = false;

    const fetchMypage = async () => {
      const accessToken = sessionStorage.getItem("accessToken");

      if (!accessToken) return;

      const [profile, wallet, blocked] = await Promise.allSettled([
        getMypage(accessToken),
        getWalletTransactions(accessToken, { type: "EARN" }),
        getBlockedUsers(accessToken),
      ]);

      if (ignore) return;

      setMypageData({
        ...(profile.status === "fulfilled" ? profile.value : {}),
        currencyBalance:
          wallet.status === "fulfilled" ? wallet.value.balance : null,
        blockedUserCount:
          blocked.status === "fulfilled"
            ? blocked.value.totalBlockedCount
            : null,
      });

      setLoadErrors({
        profile: profile.status === "rejected",
        wallet: wallet.status === "rejected",
        blocked: blocked.status === "rejected",
      });

      if (profile.status === "rejected") {
        console.error("프로필 조회 실패:", profile.reason);
      }

      if (wallet.status === "rejected") {
        console.error("수정구 조회 실패:", wallet.reason);
      }

      if (blocked.status === "rejected") {
        console.error("차단 목록 조회 실패:", blocked.reason);
      }
    };

    fetchMypage();

    return () => {
      ignore = true;
    };
  }, []);

  const handleLogout = async () => {
    const accessToken = sessionStorage.getItem("accessToken");

    try {
      if (accessToken) {
        await logout(accessToken);
      }
    } catch (error) {
      console.error("로그아웃 실패:", error);
    } finally {
      sessionStorage.removeItem("accessToken");
      sessionStorage.removeItem("refreshToken");
      sessionStorage.removeItem("nickname");

      setShowLogoutModal(false);
      navigate("/login", { replace: true });
    }
  };

  return (
    <div className="page Mypage_wrap">
      <div className="mypage_top">
        <div className="m_t_1">마이</div>
        <div className="m_t_2">
          <img src={mypageData?.profileImageUrl || profile_icon} alt="" />
          <div className="m_t_2_txt">
            <p>
              {loadErrors.profile ? "조회 실패" : (mypageData?.nickname ?? "-")}
            </p>
            <span>
              {mypageData?.departmentName && mypageData?.studentNumber
                ? `${mypageData.departmentName} · ${String(mypageData.studentNumber).slice(2, 4)}학번`
                : "-"}
            </span>
          </div>
          <button onClick={() => navigate("/mypage/edit-profile")}>
            내 정보 수정
          </button>
        </div>
        <div className="m_t_3" onClick={() => navigate("/mypage/item-history")}>
          <img src={sujeonggu} alt="" />
          <div className="m_t_3_txt">
            <span>보유한 수정구</span>
            <p>
              {loadErrors.wallet
                ? "조회 실패"
                : mypageData?.currencyBalance != null
                  ? `${mypageData.currencyBalance}개`
                  : "-"}
            </p>
          </div>
          <div className="m_t_3_btn">
            <p>내역 보기</p>
            <img src={next_btn} alt="" />
          </div>
        </div>
      </div>

      <div className="mypage_main">
        <div className="m_m_1">
          <p>내 정보</p>
          <div className="m_m_box">
            <MenuItem
              icon={matchingInfo_icon}
              title="매칭 정보"
              detail="온보딩 답변"
              onClick={() => navigate("/mypage/matching-info")}
            />
          </div>
        </div>
        <div className="m_m_2">
          <p>활동</p>
          <div className="m_m_box">
            <MenuItem
              icon={block_icon}
              title="차단 목록"
              detail={
                loadErrors.blocked
                  ? "조회 실패"
                  : mypageData?.blockedUserCount != null
                    ? `${mypageData.blockedUserCount}명`
                    : "-"
              }
              onClick={() => navigate("/mypage/block-list")}
            />
          </div>
        </div>
        <div className="m_m_3">
          <p>고객지원</p>
          <div className="m_m_box">
            <MenuItem
              icon={notice_icon}
              title="공지사항"
              onClick={() => navigate("/mypage/notice")}
            />
            <MenuItem
              icon={contact_icon}
              title="고객센터"
              onClick={() => navigate("/mypage/customer-center")}
            />
          </div>
        </div>
        <div className="m_m_4">
          <button onClick={() => setShowLogoutModal(true)}>로그아웃</button>
          <p>|</p>
          <button type="button" onClick={() => navigate("/mypage/withdraw")}>
            회원 탈퇴
          </button>
        </div>
      </div>

      <div className="mypage_bot">
        <BottomNav />
      </div>

      {showLogoutModal && (
        <LogoutModal
          onCancel={() => setShowLogoutModal(false)}
          onConfirm={handleLogout}
        />
      )}
    </div>
  );
};

export default Mypage;
