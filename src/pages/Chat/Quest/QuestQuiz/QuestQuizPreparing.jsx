import './QuestQuiz.scss';

import arrowLeft from '../../../../assets/images/Chat/arrow_left.svg';
import crystal from '../../../../assets/images/Chat/ai_quiz_crystal.svg';
import { getRelationshipStage } from '../../data/relationshipData';

const QuestQuizPreparing = ({ stage, onBack }) => {
    const stageName = stage?.name || getRelationshipStage(stage?.stage)?.stageName;

    return (
        <div className="page">
            <div className="quest_quiz">
                <header className="quest_quiz_header">
                    <button
                        type="button"
                        className="quest_quiz_back"
                        onClick={onBack}
                        aria-label="뒤로가기"
                    >
                        <img src={arrowLeft} alt="" />
                    </button>
                    <h1 className="quest_quiz_header_title">퀘스트</h1>
                </header>

                <main className="quest_quiz_content quest_quiz_preparing">
                    {stage?.stage != null && stageName && (
                        <span className="quest_quiz_stage">
                            <span aria-hidden="true">✦</span>
                            {stage.stage}단계 {stageName} 퀘스트
                        </span>
                    )}

                    <div className="quest_quiz_preparing_status" role="status">
                        <div className="quest_quiz_preparing_orb" aria-hidden="true">
                            <span className="quest_quiz_preparing_ring quest_quiz_preparing_ring_outer" />
                            <span className="quest_quiz_preparing_ring quest_quiz_preparing_ring_middle" />
                            <span className="quest_quiz_preparing_ring quest_quiz_preparing_ring_inner" />
                            <img src={crystal} alt="" width="144" height="144" />
                            <span className="quest_quiz_preparing_highlight" />
                            <span className="quest_quiz_preparing_sparkle">✨</span>
                        </div>

                        <div>
                            <h2>AI 퀴즈 준비 중이에요</h2>
                            <p>
                                대화 내용을 바탕으로 퀴즈를 만들고 있어요.
                                <br />
                                잠시만 기다려 주세요!
                            </p>
                        </div>

                        <div className="quest_quiz_preparing_dots" aria-hidden="true">
                            <span />
                            <span />
                            <span />
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default QuestQuizPreparing;
