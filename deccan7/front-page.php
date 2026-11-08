<?php
/**
 * Front page — Deccan7 Sports Academy.
 * All links are intentionally "#" (URL null for now).
 */
get_header();

$programs = array(
	array( 'Cricket Academy', 'Cricket', 'Ages 6–18', '5 days / week', '₹2,500 / mo', 'Batting, bowling, fielding and match play on turf and matting pitches with BCCI-certified coaches.', array( 'Net sessions with bowling machines', 'Video analysis of technique', 'Weekend practice matches', 'District-level trial preparation' ) ),
	array( 'Football Academy', 'Football', 'Ages 5–17', '4 days / week', '₹2,000 / mo', 'Ball mastery, tactics and fitness built around small-sided games and age-group leagues.', array( 'Technical skills & ball control', 'Small-sided match play', 'Strength & agility training', 'Inter-academy tournaments' ) ),
	array( 'Badminton Academy', 'Badminton', 'Ages 6–20', '5 days / week', '₹2,200 / mo', 'Footwork, stroke play and court craft on international-standard wooden courts.', array( 'Multi-shuttle drills', 'Singles & doubles tactics', 'Fitness & recovery plans', 'State ranking tournament support' ) ),
	array( 'Athletics & Fitness', 'Athletics', 'Ages 8+', '3 days / week', '₹1,500 / mo', 'Running technique, strength and conditioning for school athletes and everyday fitness.', array( 'Sprint & endurance programs', 'Strength & mobility', 'Nutrition guidance', 'Progress tracking' ) ),
);
$faqs = array(
	array( 'Who can join Deccan7 Sports Academy?', 'Children and young adults from age 5 upwards, from complete beginners to players preparing for competitive trials. Batches are grouped by age and skill level.' ),
	array( 'Do you offer a trial class?', 'Yes. Every new student can attend one free trial session in the sport of their choice before enrolling.' ),
	array( 'What should my child bring on the first day?', 'Sports shoes, comfortable kit, a water bottle and a towel. Sport-specific equipment is available to use at the academy during trials.' ),
	array( 'Are the coaches certified?', 'All head coaches hold recognised national certifications and are supported by fitness and first-aid trained staff.' ),
	array( 'Can parents watch the sessions?', 'Yes. There is a parents’ gallery at every facility, and we share monthly progress reports for each student.' ),
	array( 'How do I enrol?', 'Book a free trial using the button on this page, visit the academy, or message us. Our admissions team will help you pick a batch that fits your schedule.' ),
);
?>

<!-- HERO -->
<section class="d7-hero">
	<div class="d7-wrap d7-hero__in">
		<span class="d7-eyebrow"><?php esc_html_e( 'Deccan7 Sports Academy', 'deccan7' ); ?></span>
		<h1><?php esc_html_e( 'Train Like a Champion at Deccan7', 'deccan7' ); ?></h1>
		<p class="d7-lead"><?php esc_html_e( 'Professional coaching in cricket, football, badminton and athletics for young athletes who want to play, improve and compete.', 'deccan7' ); ?></p>
		<div class="d7-hero__btns">
			<a class="d7-btn d7-btn--gold" href="#join"><?php esc_html_e( 'Book a Free Trial', 'deccan7' ); ?></a>
			<a class="d7-btn d7-btn--ghost" href="#programs"><?php esc_html_e( 'Explore Programs', 'deccan7' ); ?></a>
		</div>
		<ul class="d7-stats">
			<li><strong>1000+</strong><span><?php esc_html_e( 'Students Trained', 'deccan7' ); ?></span></li>
			<li><strong>4.9★</strong><span><?php esc_html_e( 'Parent Rating', 'deccan7' ); ?></span></li>
			<li><strong>10+</strong><span><?php esc_html_e( 'Years of Coaching', 'deccan7' ); ?></span></li>
			<li><strong>25+</strong><span><?php esc_html_e( 'Certified Coaches', 'deccan7' ); ?></span></li>
		</ul>
	</div>
</section>

<!-- INTRO -->
<section class="d7-section">
	<div class="d7-wrap d7-split">
		<div>
			<h2><?php esc_html_e( 'A Sports Academy Built for Young Athletes', 'deccan7' ); ?></h2>
			<p><?php esc_html_e( 'Love the game? At Deccan7 your child gets structured training, experienced coaches and a safe, motivating environment, whether they are picking up a bat or a racket for the first time or aiming for state-level selection.', 'deccan7' ); ?></p>
			<p><?php esc_html_e( 'We focus on technique, fitness and character, building confident players on and off the field.', 'deccan7' ); ?></p>
		</div>
		<div class="d7-card d7-card--list">
			<h3><?php esc_html_e( 'With Deccan7 you get:', 'deccan7' ); ?></h3>
			<ul class="d7-ticks">
				<li><?php esc_html_e( 'Certified coaches in every sport', 'deccan7' ); ?></li>
				<li><?php esc_html_e( 'Age-wise and skill-wise batches', 'deccan7' ); ?></li>
				<li><?php esc_html_e( 'Modern grounds, courts and gym', 'deccan7' ); ?></li>
				<li><?php esc_html_e( 'Monthly progress reports for parents', 'deccan7' ); ?></li>
				<li><?php esc_html_e( 'Tournament and trial preparation', 'deccan7' ); ?></li>
				<li><?php esc_html_e( 'Fitness, nutrition and injury-prevention guidance', 'deccan7' ); ?></li>
			</ul>
		</div>
	</div>
</section>

<!-- OFFER CARDS -->
<section class="d7-section d7-section--alt">
	<div class="d7-wrap">
		<h2 class="d7-center"><?php esc_html_e( 'Admission Offers', 'deccan7' ); ?></h2>
		<div class="d7-grid d7-grid--3">
			<?php
			$offers = array(
				array( 'Early Bird', '15% Off + Free Kit', 'On annual enrolment' ),
				array( 'Sibling Offer', '10% Off Second Child', 'Any two programs' ),
				array( 'Multi-Sport', 'Add a 2nd Sport at 30% Off', 'Train in two disciplines' ),
			);
			foreach ( $offers as $o ) : ?>
				<article class="d7-offer">
					<span class="d7-offer__tag"><?php echo esc_html( $o[0] ); ?></span>
					<h3><?php echo esc_html( $o[1] ); ?></h3>
					<p><?php echo esc_html( $o[2] ); ?></p>
					<a class="d7-btn d7-btn--gold d7-btn--block" href="#join"><?php esc_html_e( 'Enrol Now', 'deccan7' ); ?></a>
				</article>
			<?php endforeach; ?>
		</div>
	</div>
</section>

<!-- STEPS -->
<section class="d7-section" id="join">
	<div class="d7-wrap">
		<h2 class="d7-center"><?php esc_html_e( 'How to Join Deccan7 Academy', 'deccan7' ); ?></h2>
		<p class="d7-center d7-muted"><?php esc_html_e( 'Getting started is simple. Just follow these 3 steps:', 'deccan7' ); ?></p>
		<div class="d7-grid d7-grid--3">
			<div class="d7-step"><span class="d7-step__n">1</span><small><?php esc_html_e( 'Connect', 'deccan7' ); ?></small><h3><?php esc_html_e( 'Contact Our Team', 'deccan7' ); ?></h3><p><?php esc_html_e( 'Call, message or visit the academy and tell us your sport and age group.', 'deccan7' ); ?></p></div>
			<div class="d7-step"><span class="d7-step__n">2</span><small><?php esc_html_e( 'Try', 'deccan7' ); ?></small><h3><?php esc_html_e( 'Attend a Free Trial', 'deccan7' ); ?></h3><p><?php esc_html_e( 'Join a trial session and meet your coach. No commitment required.', 'deccan7' ); ?></p></div>
			<div class="d7-step"><span class="d7-step__n">3</span><small><?php esc_html_e( 'Start', 'deccan7' ); ?></small><h3><?php esc_html_e( 'Enrol & Start Training', 'deccan7' ); ?></h3><p><?php esc_html_e( 'Choose a batch, complete admission and begin your journey.', 'deccan7' ); ?></p></div>
		</div>
		<p class="d7-center"><a class="d7-btn d7-btn--gold" href="#"><?php esc_html_e( 'Book a Free Trial', 'deccan7' ); ?></a></p>
	</div>
</section>

<!-- TABLE -->
<section class="d7-section d7-section--alt" id="programs">
	<div class="d7-wrap">
		<h2 class="d7-center"><?php esc_html_e( 'Our Sports Programs', 'deccan7' ); ?></h2>
		<p class="d7-center d7-muted"><?php esc_html_e( 'A complete overview of every program available at Deccan7.', 'deccan7' ); ?></p>
		<div class="d7-tablewrap" tabindex="0" role="region" aria-label="<?php esc_attr_e( 'Programs table', 'deccan7' ); ?>">
			<table class="d7-table">
				<thead><tr><th>Program</th><th>Sport</th><th>Age Group</th><th>Training</th><th>Monthly Fee</th></tr></thead>
				<tbody>
				<?php foreach ( $programs as $p ) : ?>
					<tr><td data-label="Program"><?php echo esc_html( $p[0] ); ?></td><td data-label="Sport"><?php echo esc_html( $p[1] ); ?></td><td data-label="Age Group"><?php echo esc_html( $p[2] ); ?></td><td data-label="Training"><?php echo esc_html( $p[3] ); ?></td><td data-label="Monthly Fee"><?php echo esc_html( $p[4] ); ?></td></tr>
				<?php endforeach; ?>
				</tbody>
			</table>
		</div>
	</div>
</section>

<!-- DETAILS -->
<section class="d7-section">
	<div class="d7-wrap">
		<?php foreach ( $programs as $i => $p ) : ?>
			<article class="d7-detail">
				<h3><?php echo esc_html( ( $i + 1 ) . '. ' . $p[0] ); ?></h3>
				<p><?php echo esc_html( $p[5] ); ?></p>
				<div class="d7-detail__grid">
					<ul class="d7-ticks"><?php foreach ( $p[6] as $f ) { echo '<li>' . esc_html( $f ) . '</li>'; } ?></ul>
					<dl class="d7-facts">
						<div><dt>Age Group</dt><dd><?php echo esc_html( $p[2] ); ?></dd></div>
						<div><dt>Training</dt><dd><?php echo esc_html( $p[3] ); ?></dd></div>
						<div><dt>Fee</dt><dd><?php echo esc_html( $p[4] ); ?></dd></div>
					</dl>
				</div>
				<a class="d7-btn d7-btn--gold" href="#join"><?php esc_html_e( 'Book a Free Trial', 'deccan7' ); ?></a>
			</article>
		<?php endforeach; ?>
	</div>
</section>

<!-- WHY -->
<section class="d7-section d7-section--dark">
	<div class="d7-wrap">
		<h2 class="d7-center"><?php esc_html_e( 'Why Choose Deccan7?', 'deccan7' ); ?></h2>
		<div class="d7-grid d7-grid--4">
			<?php foreach ( array(
				array( 'Expert Coaches', 'Certified, experienced and patient with every age group.' ),
				array( 'Modern Facilities', 'Floodlit grounds, indoor courts and a conditioning gym.' ),
				array( 'Safe Environment', 'Supervised sessions, first-aid staff and strict safety norms.' ),
				array( 'Proven Pathway', 'From first lesson to district and state-level competition.' ),
			) as $w ) : ?>
				<div class="d7-why"><h3><?php echo esc_html( $w[0] ); ?></h3><p><?php echo esc_html( $w[1] ); ?></p></div>
			<?php endforeach; ?>
		</div>
	</div>
</section>

<!-- FAQ -->
<section class="d7-section">
	<div class="d7-wrap d7-narrow">
		<h2 class="d7-center"><?php esc_html_e( 'Frequently Asked Questions', 'deccan7' ); ?></h2>
		<?php foreach ( $faqs as $f ) : ?>
			<details class="d7-faq"><summary><?php echo esc_html( $f[0] ); ?></summary><p><?php echo esc_html( $f[1] ); ?></p></details>
		<?php endforeach; ?>
	</div>
</section>

<!-- CTA -->
<section class="d7-cta">
	<div class="d7-wrap d7-center">
		<h2><?php esc_html_e( 'Ready to Join the Deccan7 Family?', 'deccan7' ); ?></h2>
		<p><?php esc_html_e( 'Book a free trial session and see the difference great coaching makes.', 'deccan7' ); ?></p>
		<a class="d7-btn d7-btn--gold" href="#"><?php esc_html_e( 'Book a Free Trial', 'deccan7' ); ?></a>
	</div>
</section>

<?php get_footer();
