</main>
<footer class="d7-footer">
	<div class="d7-wrap d7-footer__grid">
		<div>
			<?php deccan7_logo(); ?>
			<p class="d7-footer__about"><?php esc_html_e( 'Deccan7 Sports Academy trains young athletes with certified coaches, structured programs and a love for the game.', 'deccan7' ); ?></p>
		</div>
		<div>
			<h3><?php esc_html_e( 'Quick Links', 'deccan7' ); ?></h3>
			<?php
			wp_nav_menu( array(
				'theme_location' => 'footer',
				'container'      => false,
				'menu_class'     => 'd7-footer__list',
				'fallback_cb'    => function () {
					echo '<ul class="d7-footer__list">';
					foreach ( array( 'Programs', 'Coaches', 'Facilities', 'Admissions', 'About Us', 'Contact Us' ) as $i ) {
						echo '<li><a href="#">' . esc_html( $i ) . '</a></li>';
					}
					echo '</ul>';
				},
			) );
			?>
		</div>
		<div>
			<h3><?php esc_html_e( 'Legal', 'deccan7' ); ?></h3>
			<ul class="d7-footer__list">
				<li><a href="#"><?php esc_html_e( 'Privacy Policy', 'deccan7' ); ?></a></li>
				<li><a href="#"><?php esc_html_e( 'Terms & Conditions', 'deccan7' ); ?></a></li>
				<li><a href="#"><?php esc_html_e( 'Disclaimer', 'deccan7' ); ?></a></li>
			</ul>
		</div>
	</div>
	<div class="d7-footer__bar">
		<div class="d7-wrap">&copy; <?php echo esc_html( gmdate( 'Y' ) ); ?> Deccan7. <?php esc_html_e( 'All rights reserved.', 'deccan7' ); ?></div>
	</div>
</footer>
<?php wp_footer(); ?>
</body>
</html>
