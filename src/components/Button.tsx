import { Button as ButtonNativeBase, IButtonProps, Heading } from 'native-base';

type Props = Omit<IButtonProps, 'variant'> & {
  title: string;
  variant?: 'solid' | 'outline' | 'purple';
};

const VARIANTS = {
  solid: { bg: 'green.700', pressed: 'green.500', text: 'white', borderWidth: 0 },
  outline: { bg: 'transparent', pressed: 'gray.500', text: 'green.700', borderWidth: 2 },
  purple: { bg: 'primary.700', pressed: 'primary.500', text: 'white', borderWidth: 0 },
};

export function Button({ title, variant = 'solid', ...rest }: Props) {
  const style = VARIANTS[variant];

  return (
    <ButtonNativeBase
      bg={style.bg}
      h={14}
      rounded="sm"
      borderWidth={style.borderWidth}
      borderColor="green.700"
      _pressed={{ bg: style.pressed }}
      _hover={{ bg: style.bg, opacity: 0.9 }}
      _spinner={{ color: style.text }}
      {...rest}
    >
      <Heading color={style.text} fontSize="md">
        {title}
      </Heading>
    </ButtonNativeBase>
  );
}
