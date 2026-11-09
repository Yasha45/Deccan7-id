<?php
/**
 * Home page sections. Rendered once into the Home page content on activation
 * (as editable Custom HTML blocks) and used as a fallback if that content is empty.
 */
if ( ! defined( 'ABSPATH' ) ) { exit; }

function deccan7_home_sections() {
	$programs = deccan7_programs();
	$faqs = array(
		array( 'Who can join Deccan7 Sports Academy?', 'Children and young adults from age 5 upwards, from complete beginners to players preparing for competitive trials. Batches are grouped by age and skill level.' ),
		array( 'Do you offer a trial class?', 'Yes. Every new student can attend one free trial session in the sport of their choice before enrolling.' ),
		array( 'What should my child bring on the first day?', 'Sports shoes, comfortable kit, a water bottle and a towel. Sport-specific equipment is available to use at the academy during trials.' ),
		array( 'Are the coaches certified?', 'All head coaches hold recognised certifications and are supported by fitness and first-aid trained staff.' ),
		array( 'Can parents watch the sessions?', 'Yes. There is a parents’ gallery at every facility, and we share monthly progress reports for each student.' ),
		array( 'How do I contact the academy?', 'Use the contact page, call the front desk, or visit during training hours. Our team usually replies within one working day.' ),
		array( 'Can my child learn more than one sport?', 'Yes. Students can add a second sport at a discounted fee, with batches planned so timings do not clash.' ),
	);
	$out = array();

	ob_start();
	?>
<section class="d7-hero">
	<div class="d7-wrap">
		<span class="d7-pill"><?php esc_html_e( 'Deccan7 Sports Academy', 'deccan7' ); ?></span>
		<h1><?php esc_html_e( 'Sports Academy – Train Like a Champion at Deccan7', 'deccan7' ); ?></h1>
		<p class="d7-hero__btns">
			<a class="d7-btn d7-btn--yellow" href="#">📞 <?php esc_html_e( 'Book Free Trial', 'deccan7' ); ?></a>
			<a class="d7-btn d7-btn--red" href="#programs"><?php esc_html_e( 'View Programs', 'deccan7' ); ?></a>
		</p>
		<div class="d7-kpis">
			<div><strong>1000+</strong><span><?php esc_html_e( 'Students', 'deccan7' ); ?></span></div>
			<div><strong>5*</strong><span><?php esc_html_e( 'Ratings', 'deccan7' ); ?></span></div>
			<div><strong>10+</strong><span><?php esc_html_e( 'Years', 'deccan7' ); ?></span></div>
			<div><strong>100%</strong><span><?php esc_html_e( 'Dedication', 'deccan7' ); ?></span></div>
		</div>
	</div>
</section>
	<?php
	$out[] = ob_get_clean();

	ob_start();
	?>
<section class="d7-section d7-intro">
	<div class="d7-wrap">
		<h2 class="d7-h2-poppins"><?php esc_html_e( 'Sports Academy – Professional Coaching for Young Athletes', 'deccan7' ); ?></h2>
		<p class="d7-center"><?php esc_html_e( 'Love sport? Then the thrill of improving every week, playing in a team and competing is something you have definitely thought about. At Deccan7, your child can start training in minutes and build skills that last.', 'deccan7' ); ?><br><?php esc_html_e( 'We are a trusted neighbourhood academy. You choose the sport, and we place your child in the right batch with certified coaches and a safe, supportive environment.', 'deccan7' ); ?></p>

		<?php
		$offers = array(
			array( '🏏', 'Admission Offer', '15% Off + Free Kit on Annual Enrolment' ),
			array( '⚽', 'Sibling Offer', '10% Off for the Second Child' ),
			array( '🏸', 'Multi-Sport Offer', 'Add a 2nd Sport at 30% Off' ),
		);
		foreach ( $offers as $o ) : ?>
			<div class="d7-offer">
				<div class="d7-offer__logo"><span><?php echo esc_html( $o[0] ); ?></span></div>
				<div class="d7-offer__text"><small><?php echo esc_html( $o[1] ); ?></small><strong><?php echo esc_html( $o[2] ); ?></strong></div>
				<div class="d7-offer__rate">4.9<small>/5</small></div>
				<a class="d7-btn d7-btn--orange" href="#"><?php esc_html_e( 'Enrol Now', 'deccan7' ); ?></a>
			</div>
		<?php endforeach; ?>

		<p><?php esc_html_e( 'With Deccan7 you can:', 'deccan7' ); ?></p>
		<ul class="d7-bullets">
			<li><?php esc_html_e( 'Train in cricket, football, badminton, athletics and more', 'deccan7' ); ?></li>
			<li><?php esc_html_e( 'Join age-wise and skill-wise batches', 'deccan7' ); ?></li>
			<li><?php esc_html_e( 'Learn from certified, experienced coaches', 'deccan7' ); ?></li>
			<li><?php esc_html_e( 'Get monthly progress reports for parents', 'deccan7' ); ?></li>
			<li><?php esc_html_e( 'Prepare for tournaments and selection trials', 'deccan7' ); ?></li>
			<li><?php esc_html_e( 'Use modern grounds, courts and a conditioning gym', 'deccan7' ); ?></li>
		</ul>
	</div>
</section>
	<?php
	$out[] = ob_get_clean();

	ob_start();
	?>
<section class="d7-section d7-steps">
	<div class="d7-wrap">
		<h2 class="d7-h2-gold"><?php esc_html_e( 'How to Join Deccan7 Sports Academy?', 'deccan7' ); ?></h2>
		<p class="d7-center"><?php esc_html_e( 'Joining Deccan7 is the simplest thing you will do today. Just follow these 3 steps:', 'deccan7' ); ?></p>
		<div class="d7-cards3">
			<div class="d7-step"><span class="d7-step__i">📞</span><span class="d7-tag"><?php esc_html_e( 'Connect', 'deccan7' ); ?></span><strong><?php esc_html_e( 'Contact Our Team', 'deccan7' ); ?></strong><p><?php esc_html_e( 'Call or message us with your child’s age and favourite sport', 'deccan7' ); ?></p></div>
			<div class="d7-step"><span class="d7-step__i">⚡</span><span class="d7-tag"><?php esc_html_e( 'Try', 'deccan7' ); ?></span><strong><?php esc_html_e( 'Attend a Free Trial', 'deccan7' ); ?></strong><p><?php esc_html_e( 'Join a trial session and meet your coach, no commitment', 'deccan7' ); ?></p></div>
			<div class="d7-step"><span class="d7-step__i">🏃</span><span class="d7-tag"><?php esc_html_e( 'Start', 'deccan7' ); ?></span><strong><?php esc_html_e( 'Enrol & Start Training', 'deccan7' ); ?></strong><p><?php esc_html_e( 'Pick a batch, complete admission and begin training', 'deccan7' ); ?></p></div>
		</div>
		<p class="d7-center"><a class="d7-btn d7-btn--yellow d7-btn--sm" href="#">📞 <?php esc_html_e( 'Book Free Trial', 'deccan7' ); ?></a></p>
	</div>
</section>
	<?php
	$out[] = ob_get_clean();

	ob_start();
	?>
<section class="d7-section d7-programs" id="programs">
	<div class="d7-wrap">
		<h2 class="d7-h2-black"><?php esc_html_e( 'Our Sports Programs', 'deccan7' ); ?></h2>
		<p class="d7-center"><?php esc_html_e( 'We offer coaching across all the popular sports. Here is a complete overview of every program available at Deccan7.', 'deccan7' ); ?></p>
		<div class="d7-tablewrap" tabindex="0" role="region" aria-label="<?php esc_attr_e( 'Programs overview', 'deccan7' ); ?>">
			<table class="d7-table">
				<thead><tr><th>Program</th><th>Sport</th><th>Age Group</th><th>Training</th><th>Monthly Fee</th></tr></thead>
				<tbody>
				<?php foreach ( $programs as $p ) : ?>
					<tr><td><?php echo esc_html( $p[0] ); ?></td><td><?php echo esc_html( $p[1] ); ?></td><td><?php echo esc_html( $p[2] ); ?></td><td><?php echo esc_html( $p[3] ); ?></td><td><?php echo esc_html( $p[4] ); ?></td></tr>
				<?php endforeach; ?>
				</tbody>
			</table>
		</div>
		<p class="d7-note"><?php esc_html_e( 'All programs include certified coaching, a monthly progress report and access to academy facilities. Fees shown are sample values.', 'deccan7' ); ?></p>

		<?php foreach ( $programs as $i => $p ) : ?>
			<h3 class="d7-h3"><?php echo esc_html( ( $i + 1 ) . '. ' . $p[0] ); ?></h3>
			<?php if ( 0 === $i % 3 ) : ?><p class="d7-center"><a class="d7-btn d7-btn--yellow d7-btn--sm" href="#">📞 <?php esc_html_e( 'Book Free Trial', 'deccan7' ); ?></a></p><?php endif; ?>
			<p><?php echo esc_html( $p[5] ); ?></p>
			<div class="d7-tablewrap">
				<table class="d7-table d7-table--two">
					<thead><tr><th>Feature</th><th>Details</th></tr></thead>
					<tbody>
						<tr><td>Age Group</td><td><?php echo esc_html( $p[2] ); ?></td></tr>
						<tr><td>Training Days</td><td><?php echo esc_html( $p[3] ); ?></td></tr>
						<tr><td>Batch Timing</td><td><?php echo esc_html( $p[6] ); ?></td></tr>
						<tr><td>Highlight</td><td><?php echo esc_html( $p[7] ); ?></td></tr>
						<tr><td>Monthly Fee</td><td><?php echo esc_html( $p[4] ); ?></td></tr>
					</tbody>
				</table>
			</div>
		<?php endforeach; ?>

		<h3 class="d7-h3"><?php esc_html_e( 'Student & Parent Support', 'deccan7' ); ?></h3>
		<p><?php esc_html_e( 'Our support team is available during academy hours to help with admissions, fees and batch changes.', 'deccan7' ); ?></p>
		<div class="d7-tablewrap">
			<table class="d7-table d7-table--two">
				<thead><tr><th>Support Type</th><th>How We Help</th></tr></thead>
				<tbody>
					<tr><td>🎓 Admissions Help</td><td>Guidance on choosing the right sport, batch and timings</td></tr>
					<tr><td>💳 Fee Support</td><td>Clear fee schedules with monthly, quarterly and annual options</td></tr>
					<tr><td>🔁 Batch Changes</td><td>Switch batches when school timings change</td></tr>
					<tr><td>📈 Progress Reports</td><td>Monthly skill and fitness report for every student</td></tr>
					<tr><td>🩹 Injury & Safety</td><td>First-aid trained staff at every session</td></tr>
				</tbody>
			</table>
		</div>
		<p><?php esc_html_e( 'When your child joins Deccan7, we share helpline numbers so you are never stuck without support.', 'deccan7' ); ?></p>

		<h3 class="d7-h3"><?php esc_html_e( 'Safety & Wellbeing:', 'deccan7' ); ?></h3>
		<p><?php esc_html_e( 'Sport should always be fun and within a child’s limits. Please keep these points in mind:', 'deccan7' ); ?></p>
		<ul class="d7-bullets">
			<li><?php esc_html_e( 'Complete a basic health check before starting intense training', 'deccan7' ); ?></li>
			<li><?php esc_html_e( 'Always warm up and cool down with the coach', 'deccan7' ); ?></li>
			<li><?php esc_html_e( 'Stay hydrated and eat well on training days', 'deccan7' ); ?></li>
			<li><?php esc_html_e( 'Rest when injured and tell the coach early', 'deccan7' ); ?></li>
			<li><?php esc_html_e( 'Balance sport with school and sleep', 'deccan7' ); ?></li>
		</ul>
	</div>
</section>
	<?php
	$out[] = ob_get_clean();

	ob_start();
	?>
<section class="d7-faqhead">
	<div class="d7-wrap">
		<h2><?php esc_html_e( 'Frequently Asked Questions', 'deccan7' ); ?></h2>
		<p><?php esc_html_e( 'Get quick answers to commonly asked questions about Deccan7 Sports Academy.', 'deccan7' ); ?></p>
	</div>
</section>
	<?php
	$out[] = ob_get_clean();

	ob_start();
	?>
<section class="d7-section d7-faqs">
	<div class="d7-wrap d7-narrow" style="max-width:840px;margin-left:auto;margin-right:auto">
		<?php foreach ( $faqs as $f ) : ?>
			<div class="d7-qa"><h4><?php echo esc_html( $f[0] ); ?></h4><p><?php echo esc_html( $f[1] ); ?></p></div>
		<?php endforeach; ?>
	</div>
</section>
	<?php
	$out[] = ob_get_clean();

	return $out;
}
