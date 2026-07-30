import { Link } from "react-router-dom";
import StarRating from "./StarRating";

const GroomerCard = ({ profile }) => (
  <Link
    to={`/groomers/${profile.user._id}`}
    className="group block rounded-xl2 border border-forest/10 bg-white p-5 transition-shadow hover:shadow-lg hover:shadow-forest/5"
  >
    <div className="flex items-center gap-4">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blush font-display text-xl text-forest">
        {profile.user.name.charAt(0)}
      </div>
      <div>
        <h3 className="font-display text-lg text-forest">{profile.user.name}</h3>
        <StarRating value={profile.rating} count={profile.ratingCount} />
      </div>
    </div>
    <p className="mt-3 line-clamp-2 text-sm text-ink/70">{profile.bio || "Experienced pet groomer."}</p>
    <div className="mt-3 flex flex-wrap gap-1.5">
      {(profile.specialities || []).slice(0, 3).map((s) => (
        <span key={s} className="rounded-full bg-forest/5 px-2.5 py-1 text-xs text-forest">
          {s}
        </span>
      ))}
    </div>
  </Link>
);

export default GroomerCard;
