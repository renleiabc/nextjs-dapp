import { memo, useMemo } from 'react';
import { Button, Flex } from 'antd';

import { amountRatio } from '@/wallet';

const AmountRatio = ({ ratio, changeRatio }: { ratio: number; changeRatio: (number: number) => void }) => {
  // const [selectRatio, setSelectRatio] = useState(0);
  const selectRatio = useMemo(() => ratio, [ratio]);
  return (
    <Flex justify="space-between" className="!mb-2">
      {amountRatio.map((item) => {
        return item.value ? (
          <Button
            style={{ border: 'none' }}
            key={item.value}
            type={selectRatio === item.value ? 'primary' : 'default'}
            onClick={() => {
              changeRatio(item.value);
            }}
            className="!text-xs"
          >
            {item.label}
          </Button>
        ) : null;
      })}
    </Flex>
  );
};

export default memo(AmountRatio);
