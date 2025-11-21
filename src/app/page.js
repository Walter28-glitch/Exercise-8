import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center' }}>
      <div style={{ display: 'grid', gap: 10, textAlign: 'center' }}>
        <h1>EventBoard</h1>
        <a href="/events"><button>View Events</button></a>
        <a href="/events/new"><button>Create Event</button></a>
        <a href="/register"><button>Register</button></a>
        <a href="/login"><button>Login</button></a>
        <a href="/profile"><button>My Profile</button></a>
	<a href="/users" style={{ padding: '8px 14px', border: '1px solid #ccc', borderRadius: 6, textDecoration: 'none', background: '#f8f8f8', color: '#000', display: 'inline-block' }}>
  Browse Users
</a>
      </div>
    </main>
  );
}