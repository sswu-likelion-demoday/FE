import { useNavigate } from "react-router-dom";
import { useState, useEffect, useRef, useCallback } from "react";
import { getWalletTransactions } from "../../../../api/mypage";
import TabMenu from "../../components/TabMenu";
import MypageHeader from "../../components/MypageHeader";
import PointHistoryItem from "../../components/PointHistoryItem";
import "./ItemHistory.scss";
import sujeonggu from "../../../../assets/images/Mypage/sujeonggu.svg";

const ItemHistory = () => {
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState("획득 내역");

  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const requestIdRef = useRef(0);

  const fetchTransactions = useCallback(async (tab) => {
    const accessToken = sessionStorage.getItem("accessToken");

    if (!accessToken) return;

    const requestId = ++requestIdRef.current;

    setTransactions([]);

    try {
      setIsLoading(true);

      const data = await getWalletTransactions(accessToken, {
        type: tab === "획득 내역" ? "EARN" : "USE",
      });

      if (requestId !== requestIdRef.current) return;

      setBalance(data.balance);
      setTransactions(data.transactions);
    } catch (error) {
      if (requestId === requestIdRef.current) {
        console.error("수정구 내역 조회 실패:", error);
      }
    } finally {
      if (requestId === requestIdRef.current) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    fetchTransactions("획득 내역");

    return () => {
      requestIdRef.current += 1;
    };
  }, [fetchTransactions]);

  const handleTabChange = (tab) => {
    if (tab === selectedTab) return;

    setSelectedTab(tab);
    fetchTransactions(tab);
  };

  return (
    <div className="page ItemHistory_wrap">
      <div className="itemhistory_top">
        <MypageHeader title="수정구 내역" onBack={() => navigate("/mypage")} />
      </div>
      <div className="itemhistory_main">
        <div className="i_m_1">
          <img src={sujeonggu} alt="" />
          <span>보유한 수정구</span>
          <p>{balance}개</p>
        </div>
        <div className="i_m_2">
          <TabMenu
            tabs={["획득 내역", "사용 내역"]}
            selected={selectedTab}
            onChange={handleTabChange}
          />
        </div>

        <div
          className={selectedTab === "획득 내역" ? "i_m_earning" : "i_m_usage"}
        >
          {isLoading ? (
            <p>불러오는 중...</p>
          ) : (
            transactions.map(({ date, transactions: items }) => {
              const [, month, day] = date.split("-");

              return (
                <div className="i_m_e_1" key={date}>
                  <span>
                    {Number(month)}월 {Number(day)}일
                  </span>

                  <div className="i_m_e_box">
                    {items.map((item) => (
                      <PointHistoryItem
                        key={item.transactionId}
                        category={item.title}
                        title={item.description}
                        amount={item.amount}
                        type={selectedTab === "획득 내역" ? "EARN" : "USE"}
                      />
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default ItemHistory;
