/********************************************************************************
 * Copyright (c) 2020 TypeFox and others.
 *
 * This program and the accompanying materials are made available under the
 * terms of the Eclipse Public License v. 2.0 which is available at
 * http://www.eclipse.org/legal/epl-2.0.
 *
 * This Source Code may also be made available under the following Secondary
 * Licenses when the conditions for such availability set forth in the Eclipse
 * Public License v. 2.0 are satisfied: GNU General Public License, version 2
 * with the GNU Classpath Exception which is available at
 * https://www.gnu.org/software/classpath/license.html.
 *
 * SPDX-License-Identifier: EPL-2.0 OR GPL-2.0 WITH Classpath-exception-2.0
 ********************************************************************************/
import { injectable, injectFromBase } from 'inversify';
import { ManhattanEdgeRouter, SRoutableElementImpl, ManhattanRouterOptions, edgeInProgressID } from 'sprotty';

@injectFromBase()
@injectable()
export class CustomRouter extends ManhattanEdgeRouter {
    override getOptions(edge: SRoutableElementImpl): ManhattanRouterOptions {
        const defaultOptions = super.getOptions(edge);
        return edge.id === edgeInProgressID
            ? { ...defaultOptions, standardDistance: 1 }
            : defaultOptions;
    }
}
