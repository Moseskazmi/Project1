import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Icon from './Icon.jsx';

const variants = {
  primary: 'btn-primary',
  accent: 'btn-accent',
  outline: 'btn-outline',
};

export default function Button({
  children,
  variant = 'primary',
  to,
  href,
  icon,
  iconRight,
  className = '',
  onClick,
  type = 'button',
}) {
  const classes = `${variants[variant]} ${className}`;

  const content = (
    <>
      {icon && <span className="w-4 h-4">{icon}</span>}
      <span>{children}</span>
      {iconRight && (
        <span className="w-4 h-4">
          <Icon.arrowRight className="w-4 h-4" />
        </span>
      )}
    </>
  );

  const motionProps = {
    whileHover: { scale: 1.02 },
    whileTap: { scale: 0.98 },
  };

  if (to) {
    return (
      <motion.div {...motionProps}>
        <Link to={to} className={classes}>
          {content}
        </Link>
      </motion.div>
    );
  }
  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        {...motionProps}
      >
        {content}
      </motion.a>
    );
  }
  return (
    <motion.button type={type} onClick={onClick} className={classes} {...motionProps}>
      {content}
    </motion.button>
  );
}
