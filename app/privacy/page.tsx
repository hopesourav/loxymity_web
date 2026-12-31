import type { Metadata } from 'next';
import { LegalPage, Section, Sub, List, Callout, Table, LEGAL_VERSION, LEGAL_EFFECTIVE, TELEGRAM_UPDATED, WHATSAPP_UPDATED, UNDER13_UPDATED, PARTNER_LINKS_UPDATED } from '../_components/LegalPage';

export const metadata: Metadata = {
  title: 'Privacy Policy — Loxymity',
  description:
    'What Loxymity collects, who can see it, which providers process it, how long it is kept, how it is protected, and your rights under the DPDP Act, GDPR and US privacy laws.',
};

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      version={LEGAL_VERSION}
      effective={LEGAL_EFFECTIVE}
      notice={
        <>
          Updated {TELEGRAM_UPDATED}: Telegram (sections 2.1,{' '}
          <a href="#telegram" className="text-primary hover:underline">2.5</a>, 3, 4.3, 6, 7, 8, 10 and 11). Version{' '}
          {LEGAL_VERSION} still applies, and you are not asked to accept it again: Telegram is optional, and nothing
          that names you goes to someone else&rsquo;s Telegram unless you say yes. Also added the same day: how long
          sign-in records are kept (sections 2.1 and 8).
          <span className="block mt-1">
            Updated {WHATSAPP_UPDATED}: our WhatsApp number (sections{' '}
            <a href="#whatsapp" className="text-primary hover:underline">2.5</a>, 6, 8 and 11) — the counts we keep
            to stop floods of messages, and the numbers we block. Version {LEGAL_VERSION} still applies, and you are
            not asked to accept it again.
          </span>
          <span className="block mt-1">
            Updated {UNDER13_UPDATED}: someone who says they are under 13 (section 10) — we keep that they said so,
            and delete the account within a day. Version {LEGAL_VERSION} still applies, and you are not asked to accept
            it again.
          </span>
          <span className="block mt-1">
            Updated {PARTNER_LINKS_UPDATED}: partner links (sections 2.12, 4.8 and 6) — we count visits to a
            partner&rsquo;s link as daily totals by country, and keep nothing about the visitor. Version {LEGAL_VERSION} still
            applies, and you are not asked to accept it again.
          </span>
        </>
      }
      intro={
        <>
          <p>
            Loxymity is a location-sharing app, so it handles some of the most personal data there is.
            This policy explains exactly what we collect, who can see it, where it goes, how long we keep
            it and what you can do about it. It applies to the Loxymity apps, loxymity.com, the web
            dashboard and our WhatsApp, Alexa and Telegram integrations.
          </p>
          <Callout>
            <p className="text-dark-text font-semibold">The short version</p>
            <List>
              <li>We do not sell your data, show ads, or use your data to train AI models.</li>
              <li>
                Your location is shared with the people in your circles — and, only if you choose, with
                anyone holding a share link you create, or people asking through WhatsApp, Alexa or Telegram.
              </li>
              <li>
                Your circle sees more than a dot: history, battery, driving, arrivals and some phone
                status. Section 4 lists all of it.
              </li>
              <li>
                Locations, messages and calls are encrypted in transit and protected on our servers. Your
                location is end-to-end encrypted while you have Private location turned on (section 9), and
                Vault backups are too.
              </li>
              <li>
                In-app calls are not recorded. If we ever switch recording on, we will update this policy first and
                every call will say so before it is recorded.
              </li>
              <li>
                With approximate location on, our servers show your circles only a rounded position — except while an
                SOS you raised is open, when the circle you raised it in sees exactly where you are.
              </li>
              <li>
                You can pause sharing, leave circles, turn features off and delete your account — in the app
                or at <a href="/delete-account/">loxymity.com/delete-account</a>. You have 7 days to change
                your mind, and afterwards we keep only what the law requires, each for a set time.
              </li>
            </List>
          </Callout>
        </>
      }
    >
      <Section title="1. Who we are">
        <p>
          Loxymity is operated by <strong>AMSEK RESEARCH LABS LLP</strong>, West Bengal, India. For the
          personal data described here we are the data fiduciary under India&rsquo;s Digital Personal
          Data Protection Act, 2023 (&ldquo;DPDP Act&rdquo;) and the controller under the EU and UK GDPR.
          Contact us at <a href="mailto:privacy@loxymity.com">privacy@loxymity.com</a>. Our Grievance
          Officer is described in section 13.
        </p>
        <p>
          When you use Loxymity to locate other people, you also decide what happens to their data.
          Using it within your family or household is usually a personal activity outside data-protection
          law; using it for work, an organisation or any other non-household purpose makes you
          responsible for that data under the law. See section 4 of our{' '}
          <a href="/terms/#your-responsibilities">Terms of Service</a>.
        </p>
      </Section>

      <Section title="2. What we collect">
        <p>
          Some of this applies only if you use the feature concerned. Where a feature is on by default,
          we say so — and you can turn it off.
        </p>

        <Sub title="2.1 Information you give us">
          <List>
            <li>
              <strong>Account:</strong> name, email address, password (stored only as a secure hash by
              our authentication provider), and profile photo. If you sign in with Apple or Google, the
              name, email (or Apple private-relay address) and account identifier they provide; for
              Apple, a token we use only to revoke the link when you delete your account. Our authentication
              provider also records each sign-in, sign-out, password reset and email change, with your email
              address and sometimes your IP address (&ldquo;sign-in records&rdquo;, kept 90 days — section 8).
            </li>
            <li>
              <strong>Phone number:</strong> optional, verified through WhatsApp or Telegram, and required for a
              parent who invites a child. Used for verification, WhatsApp and Alexa, and safety features. With
              Telegram, you share your number with our bot using Telegram&rsquo;s own button; we save it to your
              account only, as with WhatsApp, and keep no Telegram record of it.
            </li>
            <li>
              <strong>Age and consent records:</strong> we ask for the month and year you were born but
              keep only whether you are 18 or older — never the date. We also keep which versions of
              these documents you accepted and when, your usage-statistics choice, and, for children, the
              parent or guardian&rsquo;s confirmation.
            </li>
            <li>
              <strong>What you create:</strong> circles and invites; places (name, location, size, alert
              settings); names you give to stops; nicknames and relationship labels you set for people
              (visible only to you); plans and schedules (including any calendar event you choose to
              import); trips and destinations; flights you track; messages and quick notes (&ldquo;On my
              way&rdquo;, &ldquo;Arrived safely&rdquo;); SOS messages and responses.
            </li>
            <li><strong>Support and requests:</strong> what you send us, and our replies.</li>
            <li>
              <strong>Blocks and reports:</strong> who you block, and when you report a message, your
              reason and a copy of the message — kept even if the sender later deletes it.
            </li>
          </List>
        </Sub>

        <Sub title="2.2 Collected from your phone while you share">
          <List>
            <li>
              <strong>Precise location</strong> — in the foreground and in the background — with its
              accuracy, speed, heading, altitude, time and how it was obtained.
            </li>
            <li>
              <strong>Phone status sent with each location:</strong> battery level and charging; activity
              (still, walking, in a vehicle) and today&rsquo;s step count; network type and, on Android, the
              name of the Wi-Fi network you are connected to (never stored for anyone under 18, or for an
              account that has not told us its age); ringer mode; when the screen was last on and whether
              the phone is idle.
            </li>
            <li>
              <strong>Location permission:</strong> whether Loxymity may use your location in the background
              — always, only while the app is open, or not at all — and when that last changed. Your phone tells
              us when it changes. Members of your circles can see it (section 4.1).
            </li>
            <li>
              <strong>Low Power Mode (iPhone) or Battery Saver (Android):</strong> whether it is on, and when that
              last changed. Your phone tells us when it changes. Members of your circles can see it (section 4.1),
              because it is the most common reason a phone reports late.
            </li>
            <li>
              <strong>Time zone:</strong> the time zone your phone is set to, so plans show at the right time for
              everyone. Members of your circles can see it.
            </li>
            <li>
              <strong>Device and app:</strong> make, model, operating system and app version, an identifier
              for this installation, and push-notification tokens.
            </li>
            <li>
              <strong>Diagnostics:</strong> crash reports, and an app diagnostic log that records how
              background tracking is behaving, so we can fix problems. The log is uploaded about once a day
              (usually on Wi-Fi or overnight), when you tap Send diagnostic log in Settings, and when we ask
              your phone for it to investigate a problem. On Android the log can include coordinates. Reports
              about how well tracking survives on your phone model (for example battery-optimisation
              state).
            </li>
          </List>
          <p>
            How often your phone reports depends on what it is doing. Typically it is at most about once a
            minute while you move and about once every ten minutes while you are still, less often on low
            battery, and phones are also woken periodically so the map stays current. Some features report
            faster for a short time: Live mode (a circle owner or admin can start it; the phone of every member
            who shares with that circle then reports about every 30 seconds for about 15 minutes, unless that
            member opts out), an active trip, or an SOS.
          </p>
          <p>
            <strong>During a planned trip in your schedule</strong> (a plan with a travel time), your phone reports
            about every 30 seconds, from 10 minutes before you should leave until you arrive, and again on the way
            back until you are home — each for at most 90 minutes, and only while the battery is at least 20% or
            charging. Shortly before, we send your phone a silent message so it knows about the plan. If your phone
            cannot report that often (for example, location is allowed only while the app is open), the app says so
            to you and to the person who made the plan.
          </p>
          <p>
            <strong>On iPhone, we can ask your phone where it is.</strong> An iPhone that is not moving may stay
            quiet for hours. When a member of your circle opens your card and your location is more than 10
            minutes old, or your iPhone has not reported for 30 minutes, we may ask it, through Apple, for one
            fresh location — at most once every 5 minutes, and for the quiet checks at most every 30 minutes and 24
            times a day — never while you have paused sharing or are in Ghost mode. Your iPhone answers with one
            location, sent like any other update, together with its battery level; with Private location on it
            sends no location, only that it is on and its battery level. This works only if you allow location
            &ldquo;Always&rdquo;.
          </p>
        </Sub>

        <Sub title="2.3 Created by the Service">
          <List>
            <li><strong>Location history</strong> and the stops and moves built from it.</li>
            <li>
              <strong>Drives</strong> (Drive Tracking is on by default): start and end places, route,
              distance, duration, speeds, speeding events, time in traffic, a score and grade, and a
              road-smoothness figure. Road smoothness comes from your phone&rsquo;s motion sensor, which is
              summarised on the phone; the raw sensor stream never leaves it.
            </li>
            <li>
              <strong>Safety events:</strong> place arrivals and departures, speeding (over 120 km/h), low
              battery, possible crashes (Crash detection is on by default), falls (if you turn Fall
              detection on), and SOS alerts and responses.
            </li>
            <li>
              <strong>Schedule checks:</strong> whether someone left, arrived on time, late or not at all, how long
              they stayed, whether they left early, whether they were home by the time set, and how far away they
              were.
            </li>
            <li>
              <strong>Plan alerts:</strong> each alert sent about a plan — which plan and day, what it said (for
              example &ldquo;hasn&rsquo;t arrived&rdquo;), who was told, and whether someone answered &ldquo;It&rsquo;s
              OK&rdquo; — so the same alert is never sent twice.
            </li>
            <li>
              <strong>Usual night place:</strong> if you have not chosen a Home, your phone may save the place where
              you spent most nights as a provisional Home, labelled &ldquo;usual night place&rdquo;, until you choose
              one. It is never saved while you use Private location, approximate location or ghost mode. A circle
              owner or admin can also set a Home for the circle, used for anyone in it who has none.
            </li>
            <li>
              <strong>Phone-off record:</strong> when your phone last reported at 5% battery or less, not charging,
              and then stopped reporting, we record that it seems to have switched off, so we can tell your circle
              (section 4.1), and how it came back (charged, still low, or heard through a nearby phone), so we can
              check how often we are right.
            </li>
            <li>
              <strong>Care alert record:</strong> when your phone stopped reporting and its battery level then,
              when you and the members of your main circle were told (and which members), any reminders, and
              when your phone reported again — so the right people are told once, and told again when you are
              back (section 4.1).
            </li>
            <li>
              <strong>Statuses:</strong> &ldquo;I&rsquo;ll be offline until…&rdquo; that you set, or &ldquo;No
              signal until…&rdquo; or &ldquo;I spoke to them&rdquo; that a member of your main circle set about
              you — who set it, and until when.
            </li>
            <li>
              <strong>Location requests (iPhone):</strong> each time we ask your iPhone for its location — why (a
              member opened your card, or your phone had been quiet), which member asked, and whether your phone
              answered.
            </li>
            <li>
              <strong>Calls:</strong> who called whom, when and for how long. Call recording is switched off
              (section 5).
            </li>
            <li>
              <strong>Viewing record:</strong> when you open a member&rsquo;s card on the map we record that
              you viewed them. Members with Privacy Shield (Infinite) can see who viewed them.
            </li>
            <li>
              <strong>Service records:</strong> notifications sent and why, monthly usage counters for
              plan allowances, purchases and plan changes, referral rewards, and a partner&rsquo;s code if you
              signed up with one (section 2.12).
            </li>
          </List>
        </Sub>

        <Sub title="2.4 Offline Bluetooth relay (on by default)">
          <p>
            &ldquo;Findable when offline&rdquo; lets a nearby Loxymity phone carry your location, or an SOS,
            to our servers when you have no internet, and lets your phone do the same for others. Your
            phone broadcasts a rotating Bluetooth identifier and small encrypted packets.{' '}
            <strong>Phones that carry a packet cannot read it; our server decrypts it</strong> and delivers
            it only to your circles. To operate the relay we record which identifier was heard by which
            phone, the signal strength and the carrying phone&rsquo;s location, kept for 7 days. You can
            turn this off in Settings → Offline relay.
          </p>
        </Sub>

        <Sub title="2.5 WhatsApp, Alexa, Telegram and the assistant (optional)">
          <List>
            <li id="whatsapp" className="scroll-mt-24">
              <strong>WhatsApp:</strong> your phone number, the messages you send to our WhatsApp number,
              and our replies. This applies to anyone who writes to our WhatsApp number, with or without a Loxymity
              account. To keep the number working for everyone, we also keep, for each number that writes to us, how
              many messages, replies and files it sent in the last hours — against a one-way scrambled code of the
              number, not the number itself — for 48 hours. A number that sends far more messages than people
              normally do is muted automatically for a day: we tell it once, in WhatsApp, and we do not keep what it
              sends while it is muted. We also keep a list of numbers we have blocked for abusing the line (section
              8), and ask Meta to stop delivering their messages.
            </li>
            <li id="alexa">
              <strong>Alexa:</strong> if you connect an Amazon Echo (adults only): the identifiers Amazon gives
              your Amazon account and your Echo speakers, the sign-in keys we give Amazon for your account (we keep
              only one-way scrambled versions of them), Amazon&rsquo;s key for signalling your Echo&rsquo;s
              &ldquo;Loxymity alert&rdquo; device (stored encrypted), the speakers you added, your Alexa settings
              (whether it answers questions, whether it includes you, your quiet hours and time zone), who said yes
              or no to your Echo naming them and for which circle (with a record of each yes, no and withdrawal),
              and what your Echo was given to say. If someone in your circles connects an Echo, we keep your own
              yes or no for each circle you share with them. We do not keep the words of anyone&rsquo;s questions —
              only that one was answered, for the monthly allowance. Voice recordings stay with Amazon.
            </li>
            <li id="telegram" className="scroll-mt-24">
              <strong>Telegram:</strong> if you connect Telegram (adults only): your Telegram user ID and the ID of
              your chat with our bot, your Telegram first name and username, when you connected it and confirmed it
              in the app, the terms you accepted, your Telegram settings (which alerts to send, whether place alerts
              make a sound, whether it answers questions, your quiet hours and time zone), the messages you send to
              our bot, and what we sent to your Telegram. We never keep your Telegram surname, photo or language, and
              we never keep the phone number you share with our bot in our Telegram records (it is saved to your
              account only, section 2.1). If someone in your circles connects Telegram, we keep your own yes or no for
              each circle you share with them, with a record of each yes, no and withdrawal. If someone writes to our
              bot without a Loxymity account connected, we keep only a count of such messages per hour (for 7 days) and, so we reply
              at most once a day, a one-way scrambled code of that chat for 24 hours — not who they are or what they
              wrote. While you verify your phone number through our bot, we keep your Telegram user
              ID only to match the number to you, and delete it within 24 hours. Questions you send our bot are understood with the help of our language-model
              provider, Groq (section 6), which receives only the text of the question.
            </li>
            <li><strong>In-app assistant (Loxy):</strong> your questions and its answers.</li>
          </List>
          <p>
            Replies can include other circle members&rsquo; names, last known place, how long ago, battery
            and activity. Only the text of a question is sent to our language-model provider (section 6).
            Answers in Telegram say less: only a nearby landmark or an area and how long ago (section 4.3).
          </p>
        </Sub>

        <Sub title="2.6 Stays on your phone">
          <List>
            <li>
              <strong>Contacts</strong> — if you allow access, read on your phone only so you can pick
              someone to invite. Never uploaded, stored or used by us to contact anyone.
            </li>
            <li>
              <strong>Calendar</strong> — read on your phone only; just the events you choose to import are
              sent, as plans.
            </li>
            <li>
              <strong>Your full on-device history</strong> — your phone keeps its own copy of your trail,
              stops and drives for as long as you choose (Data &amp; Storage).
            </li>
            <li><strong>Backups</strong> — kept on your phone unless you choose Vault (section 8).</li>
            <li>
              <strong>Sharing reminders</strong> — if Loxymity may use your location only while the app is open,
              your phone reminds you, at most once a day, that your circles can&rsquo;t see you while it is closed.
              When they were shown is kept on your phone only. Turn them off in Settings → Notifications.
            </li>
          </List>
        </Sub>

        <Sub title="2.7 Before you have an account">
          <p>
            Until an account exists on your phone, the app keeps an anonymous summary of each visit to
            the sign-up screens: how far you got, which errors happened, whether it was a first or repeat
            visit, the date, and your phone&rsquo;s make, model, operating system, app version, language,
            text size and connection type. It contains no name, email, phone number, location or device
            identifier, we do not store your IP address with it, and summaries are not linked to each other
            or to any account you create later. If you say you are under 18, it records only that answer
            and how far you got. You can turn it off on the sign-in screen.
          </p>
        </Sub>

        <Sub title="2.8 Usage statistics (optional)">
          <p>
            If you agree at sign-up, we record which setup steps you complete (for example &ldquo;circle
            created&rdquo;), linked to your account but with no names, contacts, messages or locations. Never
            collected from anyone under 18. To withdraw, email{' '}
            <a href="mailto:privacy@loxymity.com">privacy@loxymity.com</a>.
          </p>
        </Sub>

        <Sub title="2.9 Our website and dashboard">
          <p>
            loxymity.com itself uses no advertising or analytics cookies. The dashboard keeps your sign-in session
            in your browser&rsquo;s storage. Maps on the website load tiles from OpenStreetMap, and searching
            for a place on the dashboard sends your search to OpenStreetMap&rsquo;s Nominatim service, so
            your browser shares your IP address with them. Our hosting provider (Cloudflare) processes
            visitors&rsquo; IP addresses to deliver and protect the site, and some forms use Cloudflare
            Turnstile, which reads technical information about your browser to stop automated abuse.
            Videos on our home page load from YouTube only when you press play; from then on YouTube
            (Google) receives your IP address and technical information about your browser, and may set its
            own cookies under Google&rsquo;s privacy policy.
          </p>
        </Sub>

        <Sub title="2.10 Place-name reports (optional)">
          <p>
            If you tell us that a place name is wrong, that a place is not there, or suggest a missing one —
            in the app or at <a href="/places/suggest/">loxymity.com/places/suggest</a> — we keep your report:
            the place and where it is, the name you suggest, your reason and any note, with your account. When
            you suggest a name for one of your own stops, the report carries that stop&rsquo;s location; a
            report never carries anyone else&rsquo;s location. We check reports against OpenStreetMap and
            Wikidata and may ask an AI model to compare them; the model receives place names, types and public
            map information only — never who reported it, your note or your location. A name we accept is shown
            to everyone who uses Loxymity, without your details.
          </p>
        </Sub>

        <Sub title="2.11 Business enquiries">
          <p>
            If you send an enquiry from <a href="/business/">loxymity.com/business</a>, we keep what you send —
            your name, work email, organisation, country, what you need and your message — to reply and to follow
            it up. It is seen only by our team and never added to a mailing list.
          </p>
        </Sub>

        <Sub title="2.12 Partner codes">
          <p>
            If you sign up with a partner&rsquo;s code or link, we record which code you used and how it reached
            us (typed, a link, or the Google Play install). If you then buy a plan in the App Store or Google
            Play, we keep the payment records the store sends us through RevenueCat: the plan, the amount and
            currency, the country, the dates, the store&rsquo;s reference for each payment, and whether it was a
            trial, a renewal, a refund or a cancellation. If your code gives you a free month, we also record when
            we add it to your plan. We use these records to pay that partner their share and to check our
            payments against the stores&rsquo; reports. Partners see counts and amounts only — never your name,
            contact details or location. We keep the payment records as long as accounting and tax law
            requires, which can be after you delete your account (section 8).
          </p>
          <p>
            Opening a partner&rsquo;s link on our website (loxymity.com/p/&hellip;) is counted too, and so is a tap
            on one of its store buttons: we add one to that day&rsquo;s total for the partner&rsquo;s code and your
            country, and keep nothing else. Your browser learns your country from Cloudflare, which hosts our
            website, and sends only the country — never your IP address. We set no cookie, we don&rsquo;t store
            your IP address, and nothing links the count to you. Partners also see how many first payments came
            from each country, using the country of the buyer&rsquo;s app store. A country is shown to a partner
            only once at least five visits or payments in the period they are looking at came from it; smaller
            numbers are added together as &ldquo;Other countries&rdquo;. These counts, and the partners&rsquo;
            dashboards that show them, are kept by Neon in Frankfurt, Germany.
          </p>
        </Sub>

        <Sub title="2.13 Fall and crash samples (optional)">
          <p>
            If you turn on <strong>Help improve fall and crash detection</strong> (Settings; adults only, off
            unless you turn it on), each time your phone thinks you may have fallen or crashed it keeps a short
            sample on the phone and asks you &ldquo;What happened?&rdquo; (for example &ldquo;I fell&rdquo;,
            &ldquo;I dropped my phone&rdquo; or &ldquo;Car crash&rdquo;). Only after you answer do we receive your
            answer, about 15 seconds of the motion your phone measured around the jolt (movement and rotation),
            the detector&rsquo;s numbers (such as the force of the jolt and, for a crash, the speed before it),
            when it happened, your phone model and app version — linked to your account.{' '}
            <strong>Never your location, a place or anyone&rsquo;s name.</strong> Samples you do not answer stay
            on your phone and are deleted after 14 days.
          </p>
          <p>
            A fall can say something about your health, so we ask for your explicit consent first, and we record
            which wording you agreed to. We use samples only to tell a person&rsquo;s fall from a dropped or thrown
            phone, so that fewer false SOS alerts reach your circle: to train and test the fall detector that
            ships inside the app, with your account replaced by a one-way code. Samples are never shown to your
            circle or anyone outside Loxymity, never sold and never used for advertising. Turn it off at any time
            and everything you shared is deleted (section 8).
          </p>
        </Sub>

        <Sub title="2.14 Wellbeing check (optional)">
          <p>
            If you turn on the <strong>Wellbeing check</strong> (Settings → Safety &amp; alerts; adults only,
            off unless you turn it on), you choose a time each day (between 6 AM and 10 PM where you are) and up
            to 20 people who can already see your location. At that time we look at the latest report your phone
            has already sent us and today&rsquo;s step count. If it counted fewer than 50 steps, or your phone has
            not reported for 2 hours even after we wake it, the people you chose get one notification —
            &ldquo;Asha hasn&rsquo;t walked much today. Check in?&rdquo; or &ldquo;Asha&rsquo;s phone hasn&rsquo;t
            checked in today.&rdquo; <strong>They never see your step count or where you are.</strong>
          </p>
          <p>
            Nothing is sent when your step count is unknown, while you have paused sharing, during your own open
            SOS, or to anyone who can no longer see your location. During a person&rsquo;s night (10 PM to 7 AM in
            their time zone) the notification waits until 7 AM and is sent then only if it is still true. It never
            raises an SOS. While we are testing it, a check may only be recorded and nobody told; your Wellbeing
            check page in the app says when that is the case. We keep your setting and who you chose, and one
            record for each daily check: what it found, the step count and the age of the report it read, and how
            many people were told. Turn it off at any time; the people you chose can mute it in Settings →
            Notifications → Wellbeing checks.
          </p>
        </Sub>
      </Section>

      <Section title="3. Why we use it, and our legal bases">
        <Table
          head={['Purpose', 'What it covers', 'Legal basis']}
          rows={[
            ['Running the Service you asked for', 'Sharing your location with your circles, history, places and alerts, driving reports, messages, calls, trips, flights, share links, backups, integrations you link', 'Your consent (DPDP Act s.6); performing our contract with you (GDPR Art. 6(1)(b))'],
            ['Spoken alerts on an Echo (Alexa)', 'Saying a circle member’s arrivals, departures and whereabouts on another member’s Echo, and answering questions about them', 'The consent of the person spoken about, given for each circle and withdrawable at any time (DPDP Act s.6; GDPR Art. 6(1)(a)); for the person who connects the Echo, performing our contract with them (GDPR Art. 6(1)(b))'],
            ['Messages in Telegram', 'Telling another circle member, in their Telegram, when a person arrives at, leaves or passes by the circle’s places, when that person’s phone stops reporting and when it is back, and their name when they press SOS; and answering questions about the person there', 'The consent of the person the message is about, given for each circle and withdrawable at any time (DPDP Act s.6; GDPR Art. 6(1)(a)) — for people in the EEA, the UK and Switzerland, also their explicit consent to the transfer to Telegram (GDPR Art. 49(1)(a), section 7); for the person who connects Telegram, their consent (DPDP Act s.6) and performing our contract with them (GDPR Art. 6(1)(b))'],
            ['Safety and emergencies', 'SOS, crash and fall alerts, Care alerts when a phone stops reporting, the Wellbeing check you turn on, re-alerting a circle, emergency-hour calls; a Telegram message that someone in a circle pressed SOS, without their name (section 4.3)', 'Consent; and, in an emergency, a legitimate use to respond to a threat to life or health (DPDP Act s.7); vital interests (GDPR Art. 6(1)(d))'],
            ['Keeping it working and secure', 'Diagnostics, crash reports, abuse prevention, fraud and plan-limit checks', 'Consent given when you accept this policy (DPDP Act); legitimate interests (GDPR Art. 6(1)(f))'],
            ['Billing', 'Plans, trials, renewals, referral rewards, partner codes and paying partners their share', 'Contract; legal obligations (tax and accounting); for paying partners, our legitimate interest in paying them correctly (GDPR Art. 6(1)(f))'],
            ['Improving sign-up', 'Optional usage statistics; anonymous sign-up diagnostics', 'Consent; the diagnostics are anonymous'],
            ['Improving fall and crash detection', 'Fall and crash samples you choose to send (section 2.13)', 'Your explicit consent, which you can withdraw at any time (DPDP Act s.6; GDPR Art. 6(1)(a) and, because a fall can be information about your health, Art. 9(2)(a))'],
            ['Place names', 'Place-name reports you send, and checking them', 'Consent (DPDP Act); legitimate interests in accurate place names (GDPR Art. 6(1)(f))'],
            ['Business enquiries', 'Replying to an organisation that contacts us', 'Consent (DPDP Act); legitimate interests and steps before a contract (GDPR Art. 6(1)(b) and (f))'],
            ['Legal compliance', 'Responding to lawful requests, enforcing our Terms, keeping records the law requires', 'Legal obligation; legitimate uses under DPDP Act s.7'],
            ['After you delete your account', 'The registration record (180 days) and the record of what you agreed to (3 years) the law requires, including any yes or no you gave to someone’s Echo or Telegram naming you; a one-way fingerprint of your email and verified phone number (12 months) used only so a new account cannot claim a second free trial or referral reward; the store payment records of a plan bought after signing up with a partner’s code (as long as accounting and tax law requires)', 'Legal obligation (Information Technology Rules, 2021; DPDP Act s.6(10)); for the fingerprint, the purpose you accept in this policy (DPDP Act) and our legitimate interest in preventing abuse of free offers (GDPR Art. 6(1)(f))'],
          ]}
        />
        <p>
          We do not sell personal data, show advertising, build advertising profiles, or use your data to
          train machine-learning models — except fall and crash samples you choose to send (section 2.13),
          which are used only to improve the fall detector inside the app. Driving scores, arrival checks and crash detection are automated,
          but they are only shown to you and your circle and are never used to make decisions with legal
          or similarly significant effects on you.
        </p>
      </Section>

      <Section title="4. Who can see your data">
        <Sub title="4.1 People in your circles">
          <p>While you share with a circle, its members can see:</p>
          <List>
            <li>your live location and when it was last updated;</li>
            <li>your location history, for as far back as the circle&rsquo;s plan allows;</li>
            <li>
              your battery and charging, activity and steps, network type and (on Android, for adults)
              Wi-Fi network name, ringer mode, and when your phone was last active;
            </li>
            <li>
              whether Loxymity may use your location in the background (always, only while the app is open, or
              off), so they can tell why your location is not updating;
            </li>
            <li>
              whether Low Power Mode or Battery Saver is on, and, on iPhone, whether your phone answered a request
              for its location (&ldquo;Not answering&rdquo;), for the same reason;
            </li>
            <li>
              <strong>Care alerts</strong>, if they are in your main circle (below): a quiet notice when your
              battery is at 15% or less; a notification if your phone has not reported for 1 hour 30 minutes
              (&ldquo;Haven&rsquo;t heard from …&rdquo;), saying when it last reported; a notification if it seems
              to have switched off with a flat battery — its last report was at 5% or less, not charging, and
              nothing followed — giving that battery level; reminders 3, 6, 12, 24, 48 and 72 hours after its last
              report while it stays quiet; and a notification when it reports again. If a plan of yours is due at
              the time, the notification may also give the plan&rsquo;s place and time, to members who can see that
              plan. Members who were told may also see a Lock Screen card counting the time since your last report.
              Members who turned off Care alerts (&ldquo;Low battery&rdquo; in older versions of the app) are not
              told;
            </li>
            <li>
              if you turn on the Wellbeing check, only the people you chose: at most once a day, that you
              haven&rsquo;t walked much or that your phone hasn&rsquo;t checked in — never your step count or a
              place (section 2.14);
            </li>
            <li>your arrivals at and departures from places, and your schedule checks;</li>
            <li>
              your Home in that circle (the one you chose, or your usual night place), and whether your phone can
              be followed closely during a planned trip (location allowed only while the app is open, Low Power
              Mode, an app too old to report faster, or sharing paused);
            </li>
            <li>
              if a plan about you has &ldquo;Alert the circle&rdquo; on: a notification to the members of that
              plan&rsquo;s circle who can see you when you have not left, may be late, have not arrived, left early
              (only when the plan is not at a saved place) or are not home by the time set, and another when you
              then arrive or get home. You are told when a plan about you has it on, and you can turn it off for
              any plan about you; the circle then sees that you turned it off. No alert is sent while you use
              ghost mode, approximate location or Private location, have paused sharing or have an open SOS;
            </li>
            <li>
              your drives and driving scores if the circle has Platinum or Infinite and &ldquo;Share Drives
              With Circle&rdquo; is on;
            </li>
            <li>your SOS alerts, crash and other safety events, trips and live ETAs, and flights you track;</li>
            <li>your messages to the circle and, unless you hide them, your read receipts.</li>
          </List>
          <p>
            On iPhone, a member who opens your card may cause your phone to be asked for a fresh location (section
            2.2); the location it sends is shared like any other update.
          </p>
          <p>
            <strong>Your main circle</strong> is the circle your SOS goes to, which you choose in the app; until you
            choose one, Care alerts go to your only, or oldest, permanent circle. After an hour without a report we
            first send a notice to your own phone. A &ldquo;Haven&rsquo;t heard&rdquo; notification and the
            reminders wait during each member&rsquo;s night (10 PM to 7 AM in their time zone) and are sent at 7 AM
            if your phone is still quiet. No Care alert is sent about you while you have paused sharing, are in
            Ghost mode, do not share with or are hidden from your main circle, allow location only while the app is
            open, are on a flight you track, or have said you will be offline (&ldquo;I&rsquo;ll be offline
            until…&rdquo;, Settings → Location sharing). A member of your main circle can say they know why your
            phone is quiet — &ldquo;No signal until…&rdquo; (up to 72 hours) or &ldquo;I spoke to them&rdquo;
            (until your phone reports, at most 24 hours); alerts about you then stop for everyone, and the other
            members are told who said it. If you have an open SOS and your phone stops reporting for 15 minutes,
            every member of that SOS&rsquo;s circle is told, at any hour, and their SOS Lock Screen card shows when
            your phone stopped updating. When your phone reports again, you are told which circle was told.
          </p>
          <p>
            If you pause sharing, your phone stops sending new locations; members still see the last
            location you shared and when. Ghost mode (Infinite) hides your location, history, place arrivals
            and safety events from your circles, and the assistants will not say where you are.
          </p>
          <p>
            <strong>Approximate location</strong> (location blur, Infinite): while it is on, our servers give the
            members of your circles only a rounded position, about as precise as the setting you chose. Your trail,
            and anything recorded while it was on, is not shown to them; the points of your place arrivals and
            safety events are rounded; and your drives show only the nearest town at each end. Two exceptions:
            while an SOS you raised is open (at most 24 hours), the members of the circle you raised it in see your
            exact location — so help can find you — and the app tells you so; and what members saw, saved or
            screenshotted before you turned it on stays with them.
          </p>
          <p>
            Pausing, ghost mode and approximate location work from the moment you turn them on. Circle owners can
            approve, remove and manage members.
          </p>
          <p>
            In a temporary circle, members see your location history and drives only from when you joined
            it, and the circle ends on its own at the time its creator chose.
          </p>
        </Sub>
        <Sub title="4.2 Anyone with a share link you create">
          <p>
            Your name, photo, live location and its accuracy, without an account, until the link expires
            (at most 24 hours) or you revoke it. Never your history.
          </p>
        </Sub>
        <Sub id="telegram-messages" title="4.3 People asking through WhatsApp, Alexa, Telegram or the assistant">
          <p>
            A circle member who links WhatsApp, or asks the in-app assistant, can get your name, last known
            place, how long ago, battery and activity. WhatsApp answers are delivered by Meta. Only members of
            a permanent circle you are in can ask about you this way — not someone you share only a temporary
            circle with. They get nothing while you are in ghost mode, have paused sharing with them or have
            blocked them (or they you), and only your approximate area while approximate location is on.
          </p>
          <p>
            A circle member&rsquo;s Amazon Echo speaks about you only if you said yes, for that circle. When
            someone in your circles connects an Echo, you see their request in the Loxymity app (Settings → Alexa)
            or on loxymity.com (Dashboard → Alexa) and choose for each circle you share with them. You can change
            or take back your answer there at any time, and the person who connected it never sees a no. With a
            yes, their Echo says when you arrive at or leave that circle&rsquo;s places, and, for a plan in that
            circle with &ldquo;Alert the circle&rdquo; on, that you have not arrived or are not home by the planned
            time and when you then arrive or get home; it answers &ldquo;where
            is…?&rdquo; with a nearby landmark or an area (for example &ldquo;around Salt Lake, about 300 metres
            from City Centre&rdquo;) and when your location was last seen — never a street, your battery or your
            speed. It says &ldquo;at&rdquo; a place only after you have been there about 10 minutes, and never
            names a hospital, police station, school or place of worship unless it is one of the circle&rsquo;s
            own places. So that Alexa can
            recognise who is being asked about, the names of the people who said yes are sent to Amazon while the
            Echo listens for a question. If you send an SOS, it says that someone in the circle needs help, uses
            your name only if you said yes for that circle, and never says where you are. Anyone near that Echo can
            hear what it says, and Amazon may keep it in its owner&rsquo;s voice history. Other than an SOS, it says
            nothing about you while you use Private location, are in ghost mode, have paused sharing or hide your
            location from that circle; with approximate location on it gives only your area and no place alerts. It
            never names anyone under 18 and says nothing else about them. The person who connected an Echo can also
            be included on their own Echo (on unless they turn it off), so it can say their own arrivals and where
            they are.
          </p>
          <p>
            A circle member&rsquo;s <strong>Telegram</strong> gets messages about you only if you said yes, for that
            circle. When someone in your circles connects Telegram, you see their request in the Loxymity app
            (Settings → Telegram; in Simple mode, Settings → Who hears about me) and choose for each circle you share
            with them. You can change or take back your answer there at any time, and the person who connected it is
            never told you said no. With a yes, their Telegram gets a message when you arrive at, leave or pass by that
            circle&rsquo;s places; when your phone stops reporting and when it reports again (never where you are);
            your name if you press SOS in that circle (never where you are); and answers to &ldquo;where is…?&rdquo; or
            &ldquo;has … reached…?&rdquo; with a nearby landmark or an area and how long ago — never a street, your
            battery, your speed, your circle or a pin on a map. Without a yes, if you press SOS, a message that says
            only that someone in that circle pressed SOS may go to their Telegram — and only in a circle with at least
            three other adults, and only if you are an adult. Nothing is sent about you while you use ghost mode or
            Private location, have paused sharing or hide your location from that circle, and with Private location on
            you cannot be asked. With approximate location on, messages about the circle&rsquo;s own places still go,
            and answers give only your area. Nothing about anyone under 18 is sent to Telegram.
          </p>
          <p>
            Telegram is run by Telegram Messenger Inc., a company outside India and the EU that is not our processor.
            It delivers these messages and keeps them in that person&rsquo;s chat, under its own terms and privacy
            policy, until that person deletes them — even if you later say no. When you say no, we delete what we sent
            about you in the last 48 hours; older messages can be deleted only by that person, because Telegram lets
            us delete our own messages only for 48 hours. Their chats can be opened on every device signed in to their
            Telegram account. The messages are not end-to-end encrypted. We ask Telegram to stop them being forwarded
            or saved from the chat, but anyone who can see the screen can still read or photograph them. Telegram
            messages are in English.
          </p>
        </Sub>
        <Sub title="4.4 Your profile photo">
          <p>Profile photos are stored at an unlisted web address that anyone who has the address can open.</p>
        </Sub>
        <Sub title="4.5 Our team">
          <p>
            A small number of authorised people can access data when it is needed to support you, fix a
            problem, keep the Service secure, review a report, investigate a safety or abuse issue, or
            meet a legal obligation.
          </p>
        </Sub>
        <Sub title="4.6 Authorities and others">
          <p>
            We disclose data when the law requires it (for example a valid court order or a lawful
            direction under Indian law), or when we believe in good faith it is necessary to protect
            someone&rsquo;s life or safety, to prevent fraud or abuse, or to defend our legal rights. If
            Loxymity is reorganised, merged or sold, data may pass to the successor under this policy.
          </p>
        </Sub>
        <Sub title="4.7 Anyone who can see your phone">
          <p>
            Notifications, and Lock Screen cards for trips, Live mode, SOS and Care alerts, can show names,
            places, battery, how long ago a phone last reported and SOS messages on a locked phone, where anyone
            holding it can read them. You can hide the details or turn them off in Settings → Notifications.
          </p>
        </Sub>
        <Sub title="4.8 A partner whose code you used">
          <p>
            They see how many people opened their link, used their code and bought a plan, and the amounts;
            roughly where, by country, once at least five come from one country; and, when a code couldn&rsquo;t
            be applied, the reason in general terms (for example, that the account already existed) — never who
            you are, your contact details or your location (section 2.12).
          </p>
        </Sub>
      </Section>

      <Section title="5. Calls and recordings">
        <p>
          In-app calls are carried by Agora, and you can call only people you share a circle with. Calls
          between up-to-date versions of the app are encrypted in transit with a separate key for each call;
          a call with an older version of the app may not be. Call records (who, when, how long) are kept
          with your account.
        </p>
        <p>
          <strong>Call recording is switched off: in-app calls are not recorded.</strong> Voice calls were
          recorded until 30 October 2026; those recordings are stored encrypted by Cloudflare R2 and deleted 28
          days after their call. We may switch recording of voice calls back on to help investigate abuse and
          safety reports. If we do, we will update this policy first, a notice will show on every call before
          it is recorded, calls in which anyone is under 18 will never be recorded, recordings will be kept for
          28 days, and we will open one only to investigate a safety, abuse or legal matter reported to us, or
          when the law requires it. Our <a href="/terms/#calls">Terms</a> explain your part.
        </p>
      </Section>

      <Section id="providers" title="6. Service providers">
        <p>
          We use the providers below to run Loxymity. Each receives only what its job needs and may use it
          only to provide its service. We do not use advertising or analytics SDKs, and we do not collect
          your phone&rsquo;s advertising identifier.
        </p>
        <Table
          head={['Provider', 'What it does', 'What it receives']}
          rows={[
            ['Supabase (Mumbai, India)', 'Database, sign-in, file storage, server functions', 'All account and service data'],
            ['Resend', 'Sending our emails: sign-in codes and account-deletion notices', 'Your email address and the content of the email'],
            ['Cloudflare', 'R2 storage (location history in its Asia-Pacific region); hosting of loxymity.com; Turnstile checks on website forms', 'Your location history once it is more than three days old, encrypted with a key that stays in our database; encrypted Vault backups and call recordings made before recording was switched off; website visitors’ IP addresses and, for Turnstile, technical information about their browser'],
            ['Agora', 'Voice and video calls (and call recording, which is switched off)', 'Call audio and video, call participants'],
            ['Expo, Google Firebase Cloud Messaging, Apple Push Notification service', 'Delivering notifications', 'Push tokens, and the text of notifications and Lock Screen cards — which can include names, place names, battery level, how long ago a phone last reported and SOS messages; for a location request to an iPhone (section 2.2), Apple receives only the phone’s location-request token and a request number'],
            ['Google Firebase Crashlytics', 'Crash reporting', 'Device and app details, an installation identifier, recent diagnostic messages and, once signed in, your account ID'],
            ['Google Maps Platform', 'Maps on Android, Street View, directions, address and place search, place names', 'Map viewport; through our server, a trip’s start and end points, addresses or places you search for, and the coordinates for Street View'],
            ['Google (YouTube)', 'Playing our videos on loxymity.com — only when you press play', 'Your IP address and technical information about your browser; YouTube may set its own cookies'],
            ['Apple (MapKit and iOS) and Google Play services', 'Maps on iPhone; turning coordinates into place names on your phone', 'Map viewport; the coordinates being named'],
            ['BigDataCloud', 'Place names for assistant answers (fallback)', 'Coordinates'],
            ['OpenWeather, WeatherAPI', 'Weather on the map', 'A location'],
            ['Groq', 'Understanding questions asked to the assistant (in the app and in WhatsApp) and to our Telegram bot; comparing place-name reports', 'Only the text of a question; for place reports, place names, types and public map information — never who reported it'],
            ['OpenStreetMap (Overpass servers) and Wikidata (Wikimedia Foundation)', 'Checking place-name reports against public map data', 'The name and approximate area of the place being checked — nothing about you'],
            ['GitHub (Microsoft)', 'Running our scheduled maintenance and backup jobs; storing our backups', 'A copy of our database while a backup is made; stored backups are encrypted first, so GitHub cannot read them'],
            ['Neon (Databricks), Frankfurt, Germany', 'Counting visits to partners’ links on loxymity.com, and partners’ dashboards', 'The partner’s code, the day and the visitor’s country; your IP address passes through while the visit is counted and is not stored'],
            ['Neon (Databricks), Frankfurt, Germany', 'A copy of our database used to analyse how the Service works and to test changes safely', 'Account and service data, with passwords, sign-in tokens and other secrets removed or scrambled'],
            ['Google (ML Kit) and Apple (Translation)', 'Translating official alerts, on your phone', 'Nothing — the text is translated on your phone; it downloads the language pack from Google or Apple'],
            ['Meta (WhatsApp Business Platform)', 'WhatsApp verification and questions; whatever anyone sends our WhatsApp number; blocking numbers that abuse it', 'Your phone number, your messages and our replies; for a number we block, that number'],
            ['Amazon (Alexa)', 'Spoken Loxymity alerts and answers on an Echo, if a circle member connects one', 'What the Echo is given to say (a name, a place or area, the kind of event), the questions asked, and the names of the people who said yes (so Alexa can recognise them); Amazon processes voice recordings under its own privacy notice and decides how long they are kept'],
            ['Amazon Web Services (Virginia and Oregon, USA; Ireland)', 'Passing Alexa’s messages about an Echo’s Loxymity alert device to us', 'Those device messages and the Amazon account identifier in them — never your location'],
            ['Telegram Messenger Inc. (Telegram Bot Platform) — an independent company and not our processor; its representative in the EU is EDPO, Brussels', 'Delivering our messages to the Telegram of a person who connects it; passing us what people send our bot (questions, and a phone number shared to verify it)', 'The messages we send to someone’s Telegram and our replies there — names, the circle’s place names and its name, times, that someone pressed SOS or that a phone stopped reporting, and answers with a nearby landmark or an area; never a street, a position, a battery level or anything about anyone under 18 — and an “Open in Loxymity” link'],
            ['adsb.lol, adsbdb, FlightAware', 'Flight tracking', 'Flight numbers; FlightAware pages you open receive your IP address'],
            ['RevenueCat, Apple App Store, Google Play', 'Purchases and subscription status', 'Your account ID and purchase records — never your location'],
            ['Razorpay', 'Payments for plans bought on loxymity.com, when we offer them', 'Your name, email address, phone number, the plan and the payment — never your location'],
            ['Epic Games, Inc. (Kids Web Services)', 'Checking that a parent is an adult before they set up a child’s account', 'The parent’s email address, country and our account ID; Kids Web Services tells us the result'],
            ['Government alert feeds (NDMA SACHET, US National Weather Service)', 'Official hazard alerts', 'Nothing about you; we match alerts to your circle on our own servers'],
          ]}
        />
        <p>
          Telegram is not one of our processors. Messages we send to someone&rsquo;s Telegram are delivered and kept by
          Telegram, which decides itself how it stores and uses them under its own terms and privacy policy; we do
          not control that. This is why we send them only to the person who connected Telegram, and never name anyone
          there who has not said yes (section 4.3).
        </p>
      </Section>

      <Section title="7. International transfers">
        <p>
          Our database is in Mumbai, India. Some providers above process data in other countries,
          including the United States, the European Union (among them Germany, where our database copy at Neon is
          kept, and Ireland, where Amazon Web Services passes some Alexa device messages) and on global networks
          (Agora, Cloudflare). Location history more than three days old is also
          stored, encrypted, in Cloudflare R2&rsquo;s Asia-Pacific region; the key to read it stays in our database.
          Transfers out of India are permitted under section 16 of the DPDP Act except to countries the
          Government of India restricts. For people in the EEA, UK and Switzerland, we rely on the
          safeguards our providers offer, such as the European Commission&rsquo;s Standard Contractual
          Clauses and the UK addendum included in their data processing terms, where those apply.
        </p>
        <p id="telegram-transfers" className="scroll-mt-24">
          <strong>Telegram is different.</strong> When someone in your circles connects Telegram and you say yes, the
          messages about you (section 4.3) go to Telegram Messenger Inc., a company outside India and the EU that
          decides itself where it keeps them. We have no Standard Contractual Clauses or other data-protection contract
          with Telegram, and no adequacy decision covers it. For people in the EEA, the UK and Switzerland we
          therefore send messages about you to Telegram only with your explicit consent to this transfer (GDPR Art.
          49(1)(a)), which you give with your yes for a circle — and the person who connects Telegram gives theirs when
          they connect it. The risks: the law where Telegram keeps the messages may protect them less than the law
          where you live; you may not be able to enforce your rights against Telegram, or have an authority enforce
          them for you; authorities there may be able to ask Telegram for them; and Telegram keeps them in the
          recipient&rsquo;s chat until the recipient deletes them, even after you take back your yes. You can say no,
          or take back a yes, at any time (Settings → Telegram).
        </p>
      </Section>

      <Section title="8. How long we keep it">
        <Table
          head={['Data', 'How long']}
          rows={[
            ['Your latest location', 'One record, replaced with each update. Stays visible to your circle while you are a member, even when paused.'],
            ['Location history and drives on our servers', 'Up to 7 days on Free (you can open the last 2), 30 days with Gold, 90 with Platinum and 180 with Infinite — the longest window you benefit from, including through a covered circle. Moving to a shorter window does not delete points early. Points older than the window are deleted every night, so one can remain for up to a day longer. Infinite members can also auto-delete after 1, 3 or 7 days. From the fourth day, location history is also kept encrypted in Cloudflare R2 and deleted on the same schedule.'],
            ['History on your phone', 'As long as you choose (Data & Storage).'],
            ['Circle messages', '90 days.'],
            ['Direct messages', 'Until the account of either person is deleted.'],
            ['Assistant conversations in the app', '30 days.'],
            ['WhatsApp messages', 'Content 30 days; the record that a message was handled, 90 days. A message we do not answer because its number is blocked, muted or over a limit is counted but not kept.'],
            ['Message counts per WhatsApp number', 'Per number, against a one-way scrambled code of it: 48 hours after the number’s last message. Totals per hour with no number in them: 14 days.'],
            ['WhatsApp numbers we block for abuse', 'The number, the date, the reason we noted and which administrator blocked it: 12 months, then deleted. It is not part of any account, so it is not removed when an account is deleted.'],
            ['Saved WhatsApp questions', 'Until you delete your account or ask us to delete them.'],
            ['Your Alexa connection', 'Until you disconnect it, or Amazon tells us the skill was turned off; the “Loxymity alert” device is then removed from the Alexa app. Your Alexa settings (the terms you accepted, quiet hours, time zone): until you delete your account.'],
            ['Your yes or no to someone’s Echo or Telegram naming you', 'Until you change it, either of you leaves that circle, or 30 days after their last Echo was disconnected (for Telegram, 30 days after they disconnected it). The record of each yes, no and withdrawal: 3 years, also after either account is deleted, as proof of consent.'],
            ['What an Echo was given to say', '1 day. A short record that a message was sent, without its words: 30 days.'],
            ['Your Telegram connection', 'Until you disconnect it, block our bot or delete your account; then erased within a day. Restoring an account within its 7 days does not reconnect Telegram.'],
            ['Your messages to our Telegram bot', 'The words: 30 days. The record that a message was handled: 90 days. If you have not connected Telegram: only a count of such messages per hour (7 days) and a one-way scrambled code of the chat for 24 hours, never who sent them or what they said.'],
            ['What we sent to a Telegram', 'The words: 1 day. A short record that a message was sent, without its words: 30 days.'],
            ['Phone verification through Telegram', 'Deleted within 24 hours; the verified number itself is kept with your account (section 2.1).'],
            ['Messages in a Telegram chat', 'Kept by Telegram in the recipient’s chat until the recipient deletes them. When you say no, disconnect Telegram or delete your account, we delete what we sent in the last 48 hours — Telegram lets us delete our own messages only for 48 hours.'],
            ['Call recordings', 'Recording is switched off. Recordings made before 30 October 2026 are deleted 28 days after their call, including after an account is deleted. Calls involving anyone under 18 were never recorded.'],
            ['A child’s history on any phone that keeps a copy (including a parent’s) and in backups', '48 hours.'],
            ['Reports and the copy of a reported message', 'As long as needed to deal with the report and any related safety or legal matter.'],
            ['Call records, SOS alerts and responses, safety and place events, the viewing record, schedules you keep', 'While your account exists. Schedule checks: 30 days, or as long as the person’s plan keeps location history (up to 180 days). Flights: 30 days.'],
            ['Offline-relay sightings', '7 days (undelivered relay packets: 1 day).'],
            ['Notification records', '30 days.'],
            ['Sign-in records (each sign-in, sign-out, password reset and email change, with your email address and sometimes your IP address)', '90 days, and deleted with your account. Kept longer only if we are lawfully asked to preserve an account (see below).'],
            ['Phone-off records (section 2.3)', '90 days.'],
            ['Plan alerts (section 2.3)', '90 days.'],
            ['Your Home, your usual night place and a circle’s Home', 'Until it is changed or removed. Your Home in a circle is also deleted when you leave that circle; a circle’s Home when the circle is deleted. Deleted with your account.'],
            ['Care alert records (section 2.3), including the record that an SOS’s circle was told your phone stopped updating', '90 days.'],
            ['Statuses (“offline until”, “no signal until”, “I spoke to them”)', 'Until your phone reports again or the time ends; deleted within a day after that.'],
            ['The note that a low-battery notice was sent', 'Until your battery recovers, at most 30 days.'],
            ['Location requests to an iPhone (who asked, why, whether it answered)', '30 days.'],
            ['Low Power Mode / Battery Saver state, and when your iPhone last answered a location request', 'One record each, replaced when it changes; deleted with your account.'],
            ['Diagnostic log', 'About three days: one file per day of the week, deleted three days after its last upload, and with your account.'],
            ['Your time zone', 'While your account exists; replaced when it changes.'],
            ['Fall and crash samples you sent (section 2.13)', 'Up to 24 months. Deleted at once when you turn sharing off, unless the law requires us to keep them, and with your account. Samples you did not answer stay only on your phone, for 14 days.'],
            ['Wellbeing check records (section 2.14)', 'Each daily check: 60 days. Your setting and who you chose: until you delete your account.'],
            ['Place-name reports', 'Your account and any note: 180 days. The report: 24 months. A name we accepted stays in our place data, without your details.'],
            ['Business enquiries', '24 months after we last update the enquiry; spam 30 days.'],
            ['Our own encrypted database backups', '30 days, then deleted.'],
            ['Our database copy at Neon (used for analysis and testing)', 'Refreshed on the first day of every month. Anything removed from our service — including a deleted account — leaves the copy at the next refresh, so within a month.'],
            ['Crash reports (Crashlytics)', 'Up to 90 days.'],
            ['Usage statistics; anonymous sign-up diagnostics', '90 days. The diagnostics are anonymous, so we cannot find one person’s on request.'],
            ['Vault backup', 'Until you replace it or delete your account.'],
            ['Consent and age records', 'While your account exists. After it is deleted, only the record of what you agreed to and when — 3 years, so we can show consent was given.'],
            ['After an account is deleted: name, email address, phone number, and the dates it was opened and deleted', '180 days, as the Information Technology Rules, 2021 require. Then erased.'],
            ['After an account is deleted: a one-way fingerprint of its email address and verified phone number', '12 months. Used only to stop a new account claiming a second free trial or referral reward; it cannot be turned back into the email or number.'],
            ['Purchase and billing records', 'Invoices for plans bought on loxymity.com: as long as tax and accounting law requires. App Store and Google Play purchases are invoiced and kept by Apple or Google, and RevenueCat keeps the purchase record under your account ID — never your name or location. If you signed up with a partner’s code, we also keep the store’s payment records for your plan (section 2.12) as long as accounting and tax law requires, including after you delete your account; they carry your account’s random ID, never your name, contact details or location.'],
            ['Contacts', 'Never collected.'],
          ]}
        />
        <Sub title="When you delete your account">
          <p>
            Delete it in the app (You → Delete account) or at{' '}
            <a href="/delete-account/">loxymity.com/delete-account</a>. We first make sure it is you: your
            phone&rsquo;s Face ID, fingerprint or PIN in the app, or a code we email you on the website.
          </p>
          <p>
            <strong>Adults have 7 days to change their mind.</strong> Straight away you are signed out on
            every device and you disappear from your circles — from their map and member lists — your
            share links stop working and your notifications stop; anything your phones still send is
            discarded. Your Telegram connection ends at once, and we delete what we sent to your Telegram in the
            last 48 hours (restoring the account does not reconnect it). Messages and past place alerts you already
            shared stay visible to them until the deletion runs. To keep your account, sign in within the 7 days and tap Restore. You can also choose to delete it immediately. <strong>Accounts of anyone under 18 are deleted
            straight away.</strong>
          </p>
          <p>
            When the deletion runs — normally within a day of the date we gave you — we remove your
            profile, photo, location data, drives, places, messages, diagnostic logs, Vault backup,
            WhatsApp, Alexa and Telegram records and the Apple sign-in link. Circles you own pass to another adult
            member, or are deleted if no other adult is left; direct-message threads are removed for both
            people.
          </p>
          <p>
            We keep only what the table above lists for deleted accounts: the registration record for 180
            days, the record of what you agreed to for 3 years, the one-way fingerprint for 12 months,
            invoices for plans bought on loxymity.com as long as tax law requires, the store payment records
            of an account that signed up with a partner&rsquo;s code as long as accounting and tax law requires,
            and reports as long as a safety or legal matter needs them. If a court or the police lawfully ask us to preserve an
            account, we keep what they ask for as long as they require. The encrypted copy of your location history
            in Cloudflare R2 is deleted with your account. Call recordings expire within 28
            days and our own encrypted backups within 30 days. Our database copy at Neon is refreshed on
            the first day of every month, so what we delete leaves it within a month. Copies in our
            providers&rsquo; own backups are overwritten in their normal cycle.
          </p>
          <p>
            You can create a new account at any time. Deleting your account does not cancel a store
            subscription — cancel it in the App Store or Google Play.
          </p>
        </Sub>
      </Section>

      <Section title="9. How we protect it">
        <List>
          <li>All traffic between the app, the website and our servers is encrypted (TLS).</li>
          <li>
            Our database enforces row-level access rules, so each person can read only their own data and
            what their circles share with them. Server functions that need wider access are limited to
            specific jobs.
          </li>
          <li>
            From app version 0.8.899, what the app stores on your phone — history, stops, drives, places,
            messages and settings — is encrypted (AES-256) with a key that stays on that phone, sign-in
            tokens are kept in the phone&rsquo;s secure keychain or keystore, and Android cloud backups of
            the app are switched off. You can also turn on App Lock (Face ID, fingerprint or phone PIN).
          </li>
          <li>
            <strong>Vault backups</strong> are encrypted on your phone with a key made from your backup
            password, which never leaves your phone; we hold only the encrypted file and cannot read it. If
            you lose the password, we cannot recover the backup.
          </li>
          <li>
            In-app calls between up-to-date apps are encrypted in transit with a separate key for each call.
          </li>
          <li>
            Locations and relay packets are protected in transit and on our servers, and our systems can
            process them, which is how features such as alerts, history and SOS work.
          </li>
          <li>
            The exception is Private location, which adults can turn on. Your phone then seals each location
            before it is sent, and only the phones of the people in your circles can open it; your history
            is stored sealed too, and we cannot read where you are. During your own SOS your exact location is
            shared with your circle and with us, so help can find you. Features that need us to see your
            location stop or change while it is on, and the app lists them before you turn it on. We still
            see when your phone uploads, its battery level and that a place alert happened (not which place).
            You need a recovery password or Recovery Key: if you lose every phone and that key, your sealed
            locations cannot be recovered by anyone, including us.
          </li>
        </List>
        <p>
          No system is perfectly secure. If a personal-data breach affects you, we will tell you and the
          authorities as the law requires, including the Data Protection Board of India under the DPDP
          Rules.
        </p>
      </Section>

      <Section title="10. Children">
        <p>
          Under the DPDP Act anyone under 18 is a child. We ask everyone&rsquo;s month and year of birth
          at sign-up and keep only whether they are an adult — and, for someone under 13, that they said so,
          so that we can delete the account within a day. <strong>Children under 13 cannot use
          Loxymity.</strong> An account whose user says they are under 13 is deleted within a day. A child aged 13 to 17 can use it only after a parent or lawful guardian — an
          adult with a verified phone number on their own account — invites them with a child invite and
          confirms they are the child&rsquo;s parent or guardian; we record that confirmation as the
          parent&rsquo;s consent. Without it, a child who is not in any circle is not tracked and their
          account is deleted after 7 days. A child who is already in a circle can keep sharing with it for
          up to 14 days while consent is completed.
        </p>
        <p>A child&rsquo;s account is limited, and our servers and the app enforce the limits:</p>
        <List>
          <li>a child cannot create circles, invite anyone, be made a circle owner, or create a share link — and no share link ever shows a child&rsquo;s location;</li>
          <li>calls involving a child are not recorded, and the Wi-Fi network name is never stored for a child;</li>
          <li>a child&rsquo;s location history is kept for at most 48 hours on any phone that keeps a copy, including a parent&rsquo;s, and in backups;</li>
          <li>a circle is never handed to a child when the last adult leaves or deletes their account — it is deleted instead;</li>
          <li>children see no plans, offers or referral rewards, get no billing notifications, and no usage statistics are collected from them;</li>
          <li>children cannot send fall and crash samples or turn on the Wellbeing check;</li>
          <li>
            children cannot connect Telegram, and nothing naming a child is ever sent to anyone&rsquo;s Telegram — a
            child&rsquo;s SOS is never sent there at all;
          </li>
          <li>a child cannot block the parent or guardian who consented for them, but can report anything to us.</li>
        </List>
        <p>
          <strong>Deleting a child&rsquo;s account.</strong> A child aged 13 to 17 can delete their own
          account in the app; it is deleted straight away and their parent or guardian is told. A parent
          or guardian can delete the account of a child they set up from the app (Settings → Family →
          Stop and delete), which stops sharing at once and deletes the account. If the parent who set up
          a child deletes their own account and the child is left in no family circle, the child is told
          and their account is deleted 7 days later.
        </p>
        <p>
          Parents in countries with other rules for children&rsquo;s data (for example the EU, UK or US)
          must give any consent those rules require before inviting a child. If you believe a child is
          using Loxymity without a parent&rsquo;s consent, write to{' '}
          <a href="mailto:privacy@loxymity.com">privacy@loxymity.com</a> and we will act promptly.
        </p>
      </Section>

      <Section title="11. Your choices and rights">
        <Sub title="In the app, at any time">
          <List>
            <li>
              Pause sharing (Settings → Share my location), leave a circle, or delete your account (also at{' '}
              <a href="/delete-account/">loxymity.com/delete-account</a>) — with 7 days to restore it.
            </li>
            <li>
              Block someone: it stops direct messages and calls between you in both directions and hides
              their circle chat on your phone. It does not change who can see your location — for that,
              leave the circle or ask its owner. Report any message to us from the app.
            </li>
            <li>
              Turn off Drive Tracking, Share Drives With Circle, Crash detection, Fall detection, Findable
              when offline, read receipts, Smart Routine Alerts, sharing reminders and individual notification
              types.
            </li>
            <li>
              Turn off Help improve fall and crash detection (everything you shared is deleted) and the Wellbeing
              check.
            </li>
            <li>
              Say yes or no, for each circle, to someone&rsquo;s Echo or Telegram hearing about you, and change it at
              any time (Settings → Alexa, Settings → Telegram; in Simple mode, Settings → Who hears about me).
              Disconnect your own Telegram in Settings → Telegram, or send /stop to our bot.
            </li>
            <li>Change or withdraw phone permissions (location, motion, contacts, calendar, Bluetooth, notifications) in your phone&rsquo;s settings.</li>
            <li>Edit your name, photo and phone number; shorten or delete the history kept on your phone.</li>
            <li>Turn on approximate location (Infinite), and choose what notifications show on your Lock Screen (Settings → Notifications).</li>
            <li>Infinite: export a copy of your data instantly, and use ghost mode and auto-delete.</li>
          </List>
        </Sub>
        <Sub title="By email — free for everyone">
          <p>
            Email <a href="mailto:privacy@loxymity.com">privacy@loxymity.com</a> from the address on your
            account to get a copy of your data, a summary of how it is processed and who it is shared with,
            to correct or erase it, to withdraw consent, or to object. We may ask you to confirm your
            identity. We reply within 30 days, and resolve grievances within the time the law allows.
            Withdrawing consent does not affect what was done before, and some features cannot work without
            the data they need.
          </p>
          <p>
            If you wrote to our WhatsApp number without a Loxymity account, email{' '}
            <a href="mailto:privacy@loxymity.com">privacy@loxymity.com</a> with that number to ask what we hold
            under it, to have it erased, or to ask us to lift a block. We may ask you to confirm the number by
            sending us a word we give you from it.
          </p>
        </Sub>
        <Sub title="India (DPDP Act)">
          <p>
            You have the right to a summary of your personal data and its processing (s.11), to
            correction, completion, updating and erasure (s.12), to grievance redressal (s.13), and to
            nominate someone to exercise your rights if you die or become incapable (s.14) — email us to
            register a nominee. If you are not satisfied with our response, you may complain to the{' '}
            <a href="https://www.dpb.gov.in" target="_blank" rel="noopener noreferrer">Data Protection Board of India</a>.
          </p>
        </Sub>
        <Sub title="EEA, UK and Switzerland (GDPR)">
          <p>
            You have the rights of access, rectification, erasure, restriction, data portability and
            objection, and to withdraw consent at any time. You may complain to your local data-protection
            authority.
          </p>
        </Sub>
        <Sub title="United States (including California)">
          <p>
            We collect the categories described in section 2: identifiers, contact details, precise
            geolocation, device and network information, audio (call recordings, only while recording is
            switched on), communications, and purchase records. We do not sell or share personal information for cross-context behavioural
            advertising, and we use precise geolocation and other sensitive personal information only to
            provide the Service. You may ask to know, correct or delete your personal information, and we
            will not discriminate against you for doing so. An authorised agent may make a request for you
            with your signed permission.
          </p>
        </Sub>
      </Section>

      <Section title="12. Changes to this policy">
        <p>
          The version and effective date are at the top of this page. When we make a material change we
          will tell you in the app or by email and ask you to review and accept it in the app.
        </p>
      </Section>

      <Section id="contact" title="13. Contact and Grievance Officer">
        <List>
          <li><strong>AMSEK RESEARCH LABS LLP</strong>, West Bengal, India.</li>
          <li>Privacy questions and requests: <a href="mailto:privacy@loxymity.com">privacy@loxymity.com</a></li>
          <li>
            Grievance Officer (DPDP Act and the Information Technology Act, 2000): write to{' '}
            <a href="mailto:privacy@loxymity.com">privacy@loxymity.com</a> with &ldquo;Grievance&rdquo; in the
            subject. We acknowledge grievances within 24 hours and aim to resolve them within 15 days.
          </li>
          <li>Everything else: <a href="mailto:support@loxymity.com">support@loxymity.com</a></li>
        </List>
      </Section>
    </LegalPage>
  );
}
