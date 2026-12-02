import profilePicture from './assets/profile.jpg'


function Card() {
    return (
        <div className="card">
            <div className="card--header"></div>

            <img src={profilePicture} alt="profile-picture" className="avatar" />

            <div className="card--body">
                <h2 className="text-header">CodeGym</h2>
                <p className="text-sub">Java fullstack training bootcamp</p>
                <button className="btn">FOLLOW</button>
            </div>
        </div>
    )
}

export default Card;