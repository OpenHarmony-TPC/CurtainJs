/**
 * Copyright (c) 2021 zhaodongyang
   CurtainJs is licensed under Mulan PSL v2.
   You can use this software according to the terms and conditions of the Mulan PSL v2.
   You may obtain a copy of Mulan PSL v2 at:
            http://license.coscl.org.cn/MulanPSL2
   THIS SOFTWARE IS PROVIDED ON AN "AS IS" BASIS, WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO NON-INFRINGEMENT, MERCHANTABILITY OR FIT FOR A PARTICULAR PURPOSE.
   See the Mulan PSL v2 for more details.
 */

export class config {
    constructor(left, top, width, height, id, isDraw, type="rect") {
        this.left = left || 0;
        this.top = top || 0;
        this.width = width || 1080;
        this.height = height || 1920;
        this.id = id || '';
        this.isDraw = isDraw || true //高亮区域是否显示 某些组件可能只需要坐标 不需要高亮
        this.type = type || "rect" //高亮区域的形状 矩形或者圆
    }
}