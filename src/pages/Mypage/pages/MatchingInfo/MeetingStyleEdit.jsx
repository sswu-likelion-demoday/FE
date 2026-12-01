import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { updateMatchingProfile } from "../../../../api/mypage";
import OptionGroup from "../../../Onboarding/Preference/components/OptionGroup";
import MatchingEditLayout from "../../components/MatchingEditLayout";
import "./MeetingStyleEdit.scss";

const meetingOptions = [
  { id: 1, label: "먼저 다가가서 말을 거는 편이에요" },
  { id: 2, label: "먼저 다가와주면 편하게 친해져요" },
  { id: 3, label: "대화를 많이 나누며 천천히 가까워져요" },
  { id: 4, label: "같이 무언가를 하면서 자연스럽게 친해져요" },
  { id: 5, label: "가벼운 만남부터 시작하는 게 편해요" },
  { id: 6, label: "한 번 친해지면 오래 깊게 지내는 편이에요" },
];

const socialStyleMap = {
  1: "FIRST_APPROACH",
  2: "RESPOND_COMFORTABLY",
  3: "CONVERSATION_BASED",
  4: "ACTIVITY_BASED",
  5: "CASUAL_START",
  6: "SLOW_AND_DEEP",
};

const MeetingStyleEdit = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const originalValues = location.state?.socialStyleIds;

  const [selectedValues, setSelectedValues] = useState(originalValues ?? []);

  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    if (isSaving) return;

    if (!Array.isArray(originalValues)) {
      alert("기존 매칭 정보를 불러오지 못했습니다.");
      return;
    }

    if (selectedValues.length < 1 || selectedValues.length > 2) {
      alert("만남 방식은 1~2개 선택해 주세요.");
      return;
    }

    const accessToken = sessionStorage.getItem("accessToken");

    if (!accessToken) {
      alert("로그인이 필요합니다.");
      return;
    }

    const socialStyles = selectedValues.map((id) => socialStyleMap[id]);

    if (socialStyles.some((value) => !value)) {
      alert("유효하지 않은 선택값입니다.");
      return;
    }

    try {
      setIsSaving(true);

      await updateMatchingProfile(accessToken, {
        socialStyles,
      });

      navigate("/mypage/matching-info");
    } catch (error) {
      alert(error.message || "만남 방식 수정에 실패했습니다.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <MatchingEditLayout
      className="MeetingStyleEdit_wrap"
      title="사람을 만나는 방식"
      heading={
        <>
          사람을 만나는 방식은
          <br />
          주로 어떤 편인가요?
        </>
      }
      description="최대 2개까지 선택"
      selectedCount={selectedValues.length}
      onSave={handleSave}
    >
      <OptionGroup
        options={meetingOptions}
        columns={1}
        variant="list"
        selectedValues={selectedValues}
        onChange={setSelectedValues}
        maxSelect={2}
      />
    </MatchingEditLayout>
  );
};

export default MeetingStyleEdit;
