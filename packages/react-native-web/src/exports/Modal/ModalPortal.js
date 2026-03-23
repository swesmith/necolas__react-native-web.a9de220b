/**
 * Copyright (c) Nicolas Gallagher.
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow
 */

import * as React from 'react';
import { createPortal } from 'react-dom';
import canUseDOM from '../../modules/canUseDom';

export type ModalPortalProps = {|
  children: any
|};

function ModalPortal(props: ModalPortalProps): React.Node {
  const { children } = props;
  const elementRef = React.useRef(null);

  if (canUseDOM && !elementRef.current) {
    const element = document.createElement('div');

    
  }

  React.useEffect(() => {
    
  }, []);

  return elementRef.current && canUseDOM
    ? createPortal(children, elementRef.current)
    : null;
}

export default ModalPortal;
