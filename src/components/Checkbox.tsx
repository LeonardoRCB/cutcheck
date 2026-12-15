import { Box, HStack, Pressable, Text } from 'native-base';

type Props = {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

export function Checkbox({ label, checked, onChange }: Props) {
  return (
    <Pressable onPress={() => onChange(!checked)} accessibilityRole="checkbox" accessibilityState={{ checked }}>
      <HStack alignItems="center">
        <Box
          size={5}
          borderWidth={2}
          borderColor="secondary.700"
          rounded="xs"
          alignItems="center"
          justifyContent="center"
        >
          {checked && <Box size={2.5} bg="secondary.700" rounded="xs" />}
        </Box>
        <Text ml={2} color="white" fontFamily="heading" fontSize="md">
          {label}
        </Text>
      </HStack>
    </Pressable>
  );
}
