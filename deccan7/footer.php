</main>
<footer class="d7-footer">
	<div class="d7-wrap d7-footer__grid">
		<div class="d7-footer__about">
			<p><?php esc_html_e( 'Deccan7 is a sports academy for young athletes. Certified coaches, structured programs and modern facilities for cricket, football, badminton and more.', 'deccan7' ); ?></p>
		</div>
		<div>
			<h3><?php esc_html_e( 'Company', 'deccan7' ); ?></h3>
			<ul class="d7-footer__list">
				<li><a href="#"><?php esc_html_e( 'About Us', 'deccan7' ); ?></a></li>
				<li><a href="#"><?php esc_html_e( 'Contact Us', 'deccan7' ); ?></a></li>
				<li><a href="#"><?php esc_html_e( 'Blog', 'deccan7' ); ?></a></li>
			</ul>
		</div>
		<div>
			<h3><?php esc_html_e( 'Legal', 'deccan7' ); ?></h3>
			<ul class="d7-footer__list">
				<li><a href="#"><?php esc_html_e( 'Disclaimer', 'deccan7' ); ?></a></li>
				<li><a href="#"><?php esc_html_e( 'Privacy', 'deccan7' ); ?></a></li>
				<li><a href="#"><?php esc_html_e( 'Terms', 'deccan7' ); ?></a></li>
			</ul>
		</div>
		<div>
			<h3><?php esc_html_e( 'Stay Updated With Us', 'deccan7' ); ?></h3>
			<p class="d7-footer__news"><?php esc_html_e( 'Get news on new batches, tournaments and admission offers.', 'deccan7' ); ?></p>
			<?php if ( shortcode_exists( 'jetpack_subscription_form' ) ) : ?>
				<?php echo do_shortcode( '[jetpack_subscription_form show_subscribers_total="false" submit_button_text="Submit"]' ); ?>
			<?php else : ?>
				<a class="d7-btn d7-btn--yellow d7-btn--sm" href="#"><?php esc_html_e( 'Contact Us', 'deccan7' ); ?></a>
			<?php endif; ?>
		</div>
	</div>
	<div class="d7-wrap d7-footer__bar">
		<span>&copy; <?php echo esc_html( gmdate( 'Y' ) ); ?> <?php esc_html_e( 'Deccan7. All rights reserved.', 'deccan7' ); ?></span>
		<span class="d7-social"><a href="#">X</a><a href="#">Facebook</a><a href="#">YouTube</a><a href="#">Instagram</a></span>
	</div>
</footer>
<?php wp_footer(); ?>
</body>
</html>
