---
layout: layout.njk
title: Home
---

<section style="display:flex; flex-wrap:wrap; gap:2rem; align-items:center; margin-bottom:3rem;">
  <img src="/images/portrait.jpg" alt="Senator Douglas Roche, O.C." 
       style="width:210px; height:auto; border-radius:6px; border:1px solid #e2dfd7;" />
  <div style="flex:1; min-width:280px;">
    <h1 style="margin-top:0;">Senator Douglas Roche, O.C.</h1>
    <p style="font-size:1.15rem; color:#3a3f47;">
      Author, parliamentarian, diplomat, and lifelong advocate for nuclear disarmament, human security, and a global culture of peace.
    </p>
    <p>
      <a href="/bio/" style="display:inline-block; background:#1b365d; color:#fff; padding:0.55rem 1.1rem; border-radius:4px; text-decoration:none; margin-right:0.75rem;">Read Biography</a>
      <a href="/books/" style="display:inline-block; border:1px solid #1b365d; color:#1b365d; padding:0.55rem 1.1rem; border-radius:4px; text-decoration:none;">Explore Books</a>
    </p>
  </div>
</section>

<hr style="border:0; border-top:1px solid #e2dfd7; margin:2.5rem 0;" />

<h2>Recent Writings &amp; Speeches</h2>
<ul style="list-style:none; padding:0;">
  {% for item in archive.writings.slice(0, 5) %}
    <li style="padding:0.65rem 0; border-bottom:1px solid #e2dfd7;">
      <span style="color:#5c6470; font-size:0.9rem; margin-right:0.75rem;">{{ item.displayDate }}, {{ item.year }}</span>
      <a href="{{ item.url | resolveUrl }}" target="_blank" rel="noopener" style="color:#1b365d; font-weight:500; text-decoration:none;">
        {{ item.title }}
      </a>
      {% if item.venue %}<span style="color:#5c6470;"> &mdash; <em>{{ item.venue }}</em></span>{% endif %}
    </li>
  {% endfor %}
</ul>
<p style="margin-top:1.25rem;">
  <a href="/writings/" style="color:#8b2635; font-weight:600; text-decoration:none;">View all {{ archive.totalCount }} archived writings &rarr;</a>
</p>