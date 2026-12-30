export default function Avatar({ user }) {
  if (user.photo) return <span className="avatar"><img src={user.photo} alt="" /></span>;
  return <span className="avatar">{(user.name?.[0] || "G").toUpperCase()}</span>;
}
