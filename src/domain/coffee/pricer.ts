export type Category = 'size' | 'creamer';
export type Option = 'small' | 'medium' | 'large' | 'none' | 'dairy' | 'non-dairy';
export type Price = number;

export interface Pricer {
  /**
   * Invoked each time the user makes a selection.
   * No need to validate arguments, the caller validates the
   * arguments before this function is invoked.
   * @returns the total price of the coffee so far given all the
   * selections made
   */
  (category: Category, option: Option): Price;
}

const SIZE_PRICES = {
  small: 1.0,
  medium: 1.5,
  large: 2.0,
} as const satisfies Readonly<Record<'small' | 'medium' | 'large', Price>>;

const CREAMER_PRICES = {
  none: 0.0,
  dairy: 0.25,
  'non-dairy': 0.5,
} as const satisfies Readonly<Record<'none' | 'dairy' | 'non-dairy', Price>>;

type SizeOption = keyof typeof SIZE_PRICES;
type CreamerOption = keyof typeof CREAMER_PRICES;

type SelectionState = Readonly<{
  size: SizeOption;
  creamer: CreamerOption;
}>;

const INITIAL_STATE: SelectionState = {
  size: 'small',
  creamer: 'none',
};

const totalPrice = (selection: SelectionState): Price =>
  SIZE_PRICES[selection.size] + CREAMER_PRICES[selection.creamer];

const applySize = (current: SelectionState, option: Option): SelectionState => ({
  ...current,
  size: option as SizeOption,
});

const applyCreamer = (current: SelectionState, option: Option): SelectionState => ({
  ...current,
  creamer: option as CreamerOption,
});

const applySelection: Readonly<
  Record<Category, (current: SelectionState, option: Option) => SelectionState>
> = {
  size: applySize,
  creamer: applyCreamer,
};

export const createPricer = (): Pricer => {
  let state: SelectionState = INITIAL_STATE;

  return (category: Category, option: Option): Price => {
    state = applySelection[category](state, option);
    return totalPrice(state);
  };
};
