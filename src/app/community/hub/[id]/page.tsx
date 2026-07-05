import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { HUBS } from '../../../../data/hubs';
import styles from './page.module.css';
import { Button } from '../../../../components/Button';

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const hub = HUBS.find((h) => h.id === resolvedParams.id);
  
  if (!hub) {
    return { title: 'Hub Not Found' };
  }

  return {
    title: hub.title,
    description: hub.desc,
    openGraph: {
      title: `${hub.title} | KonnectDrive Community`,
      description: hub.desc,
      images: [hub.image],
    },
  };
}

export function generateStaticParams() {
  return HUBS.map((hub) => ({
    id: hub.id,
  }));
}

export default async function HubSpacePage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const hub = HUBS.find((h) => h.id === resolvedParams.id);

  if (!hub) {
    notFound();
  }

  return (
    <div className={`${styles.page} dark-theme`}>
      {/* ── Hero ── */}
      <section className={styles.hero}>
        <Link href="/community" className={styles.backLink}>
          ← Back to Community
        </Link>
        
        <div className={styles.heroBgWrapper}>
          <Image 
            src={hub.image} 
            alt={hub.title} 
            fill 
            className={styles.heroBg}
            style={{ objectFit: 'cover', objectPosition: 'center' }} 
          />
        </div>
        
        <div className={styles.heroContent}>
          <div className={styles.heroIcon}>{hub.icon}</div>
          <h1 className={styles.heroTitle}>{hub.title}</h1>
          <p className={styles.heroDesc}>{hub.desc}</p>
          
          <div className={styles.heroMeta}>
            <div className={styles.memberCount}>
              <div className={styles.memberDot} />
              {hub.meta}
            </div>
            <Button href={`/community/hub/${resolvedParams.id}/join`} variant="primary">
              Join Hub
            </Button>
          </div>
        </div>
      </section>

      {/* ── Main Dashboard ── */}
      <section className={styles.contentGrid}>
        
        {/* Main Feed */}
        <main className={styles.feedColumn}>
          <header className={styles.feedHeader}>
            <h2 className={styles.feedTitle}>Trending Discussions</h2>
          </header>
          
          <div className={styles.feedList}>
            {hub.discussions.map((post) => (
              <article key={post.id} className={styles.discussionCard}>
                <div className={styles.authorAvatar}>{post.authorAvatar}</div>
                <div className={styles.discussionContent}>
                  <h3 className={styles.discussionTitle}>
                    {post.isPinned && <span className={styles.pinnedBadge}>Pinned</span>}
                    {post.title}
                  </h3>
                  <div className={styles.discussionMeta}>
                    <span className={styles.metaItem}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                      {post.author}
                    </span>
                    <span className={styles.metaItem}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                      {post.replies} replies
                    </span>
                    <span className={styles.metaItem}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                      {post.timeAgo}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </main>

        {/* Sidebar */}
        <aside className={styles.sidebar}>
          
          <div className={styles.sidebarWidget}>
            <h3 className={styles.widgetTitle}>Hub Guidelines</h3>
            <ul className={styles.rulesList}>
              <li>Be respectful to fellow members.</li>
              <li>No spam or irrelevant promotions.</li>
              <li>Protect rider privacy.</li>
              <li>Report suspicious activity to admins.</li>
            </ul>
          </div>

          <div className={styles.sidebarWidget}>
            <h3 className={styles.widgetTitle}>Top Contributors</h3>
            <div className={styles.contributorsList}>
              {hub.contributors.map((user) => (
                <div key={user.name} className={styles.contributorRow}>
                  <div className={styles.authorAvatar} style={{ width: '32px', height: '32px', fontSize: '0.8rem' }}>
                    {user.avatar}
                  </div>
                  <div className={styles.contributorInfo}>
                    <span className={styles.contributorName}>{user.name}</span>
                    <span className={styles.contributorRole}>{user.role}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </aside>

      </section>
    </div>
  );
}
