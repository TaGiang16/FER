import studentProfile from "../datas/student";
import friends from "../datas/friends";

const StudentCard = () => {
    return (
        <main className="student-page">
            <section className="student-card" aria-labelledby="student-name">
                <div className="student-card__content">
                    <header className="student-card__header">
                        <img
                            className="student-card__avatar"
                            src={studentProfile.avatar}
                            alt={`Ảnh đại diện của ${studentProfile.fullName.trim()}`}
                        />
                        <div className="student-card__identity">
                            <h1 className="student-card__name" id="student-name">
                                {studentProfile.fullName.trim()}
                            </h1>
                            <p className="student-card__student-id">
                                Student Profile Card
                            </p>
                            <p className="student-card__student-id">
                                Student ID: {studentProfile.studentId}
                            </p>
                        </div>
                    </header>
                    <div>

                        <h1 className="student-card__name">
                            Information
                        </h1>
                        <p className="student-card__student-id">
                            {`${studentProfile.fullName.trim()}`} - {studentProfile.studentId} - class {studentProfile.className} - subject {studentProfile.subject}
                        </p>
                    </div>

                    <dl className="student-card__details">
                        <div className="student-card__detail">
                            <dt>Class :{studentProfile.className}</dt>
                        </div>
                        <div className="student-card__detail">
                            <dt>Subject :{studentProfile.subject}</dt>
                        </div>
                    </dl>

                    <div className="student-card__hobbies">
                        <h2>Hobbies</h2>
                        <ul>
                            {studentProfile.hobbies.map((hobby) => (
                                <li key={hobby}>{hobby}</li>
                            ))}
                        </ul>
                    </div>

                    <div
                        className="student-card__status"
                    >
                        <h2>Current Student Status</h2>
                        <p className="student-card__status-text">
                            {studentProfile.isOnline
                                ? "Online - Student is available now"
                                : "Offline - Student is not available now"}
                        </p>
                    </div>
                    <button className="student-card__offline-button" type="button">
                        Switch to Offline
                    </button>

                    <section className="student-card__friends" aria-labelledby="friends-heading">
                        <h2 className="student-card__friends-heading" id="friends-heading">
                            My Friends
                        </h2>
                        <p>Total Friends: {friends.length}</p>
                        <ul className="friends-list">
                            {friends.map((friend) => (
                                <li className="friends-list__item" key={friend.id}>
                                    <span className="friends-list__details">
                                        {friend.name} - {friend.age} - {friend.address}
                                    </span>
                                    <button className="friends-list__button" type="button">
                                        {friend.isFollowing ? "Unfollow" : "Follow"}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>
            </section>
        </main>
    )
}
export default StudentCard;