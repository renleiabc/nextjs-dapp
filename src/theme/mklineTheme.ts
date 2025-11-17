import { TooltipShowRule, TooltipShowType } from 'klinecharts';

import { ThemeMode } from '@/types';

export const klineTheme = (mode: ThemeMode) => {
  return {
    separator: {
      color: 'transparent', // 设置分割线颜色
      fill: true
    },
    xAxis: {
      show: true,
      axisLine: {
        show: true,
        color: mode === 'dark' ? '#2A2E39' : '#f0f0f0' // X轴线颜色
      },
      tickLine: {
        show: true,
        color: mode === 'dark' ? '#2A2E39' : '#f0f0f0' // X轴刻度颜色
      }
      /* tickText: {
        show: true,
        color: '#ffffff' // X轴文字颜色
      } */
    },
    yAxis: {
      show: true,
      axisLine: {
        show: true,
        color: mode === 'dark' ? '#2A2E39' : '#f0f0f0' // Y轴线颜色
      },
      tickLine: {
        show: true,
        color: mode === 'dark' ? '#2A2E39' : '#f0f0f0' // Y轴刻度颜色
      }
      /* tickText: {
        color: '#ffffff' // Y轴文字颜色
      } */
    },
    grid: {
      show: true,
      horizontal: {
        color: mode === 'dark' ? '#2A2E39' : '#f0f0f0',
        size: 1
      },
      vertical: {
        color: mode === 'dark' ? '#2A2E39' : '#f0f0f0',
        size: 1
      }
    },
    candle: {
      priceMark: {
        show: true,
        high: {
          color: '#76808F'
        },
        low: {
          color: '#76808F'
        }
        /* last: {
          //   show: false,
          upColor: '#26C796', // 当前价上涨时颜色
          downColor: '#FE3F3F', // 当前价下跌时颜色
          noChangeColor: '#888888' // 当前价不变颜色
        } */
      },
      tooltip: {
        //  show: false,
        showType: TooltipShowType.Rect,
        showRule: TooltipShowRule.FollowCross,
        text: {
          size: 10
        }
      },
      bar: {
        upColor: '#26C796',
        downColor: '#FE3F3F',
        noChangeColor: '#888888',
        // noChangeColor: '#888888',
        upBorderColor: '#26C796',
        downBorderColor: '#FE3F3F',
        noChangeBorderColor: '#888888',
        upWickColor: '#26C796',
        downWickColor: '#FE3F3F',
        noChangeWickColor: '#888888'
      }
    },
    indicator: {
      // heightRatios: [10, 10],
      tooltip: {
        offsetLeft: 0,
        text: {
          size: 10
        }
      },
      bars: [
        {
          // 'fill' | 'stroke' | 'stroke_fill'
          // style: 'fill',
          // 'solid' | 'dashed'
          //  borderStyle: 'solid',
          borderSize: 1,
          borderDashedValue: [2, 2],
          upColor: '#26C796',
          downColor: '#FE3F3F'
          // noChangeColor: 'green'
        }
      ]
    }
  };
};

export const klineInterval = [
  {
    label: '1m',
    value: '1m'
  },
  {
    label: '5m',
    value: '5m'
  },
  {
    label: '15m',
    value: '15m'
  },
  {
    label: '30m',
    value: '30m'
  },
  /*   {
    label: '1h',
    value: '1h'
  }, */
  /* {
    label: '2h',
    value: '2h'
  }, */
  /*  {
    label: '4h',
    value: '4h'
  }, */
  {
    label: '1D',
    value: '1d'
  }
  /*  {
    label: '1W',
    value: '1w'
  } */
  /* {
    label: 'M',
    value: '1M'
  },
  {
    label: 'Y',
    value: '1Y'
  } */
];
