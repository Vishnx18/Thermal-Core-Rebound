# Transient model and search proof

Let $s,c$ denote uniform surface and core rises in K from constant ambient. Start at zero. Each pulse deposits $Q$ joules instantly on the surface, so $s^+=s^-+Q/C_s$ and the core stays continuous. With $C_s=1,C_c=3$ J/K, $H=0.4$ W/K and conductance $G$ W/K, each balance has units of watts.

$$C_s\dot s=-Hs-G(s-c),\qquad C_c\dot c=G(s-c).$$

Adding cancels internal flux. Total stored energy decreases at rate $Hs$ between pulses even when the core heats. Let $a=(H+G)/C_s,b=G/C_s,f=G/C_c$. Substitution of $s=c+\dot c/f$ gives

$$\ddot c+(a+f)\dot c+f(a-b)c=0.$$

Write $\delta=\sqrt{(a-f)^2+4bf}$, $r=(a+f+\delta)/2$, $l=f(a-b)/r$. Both decay rates are positive. Using the product for the smaller root avoids subtracting nearby numbers. From initial value and slope,

$$c(t)=Ae^{-lt}+(c_0-A)e^{-rt},\quad A=[f(s_0-c_0)+rc_0]/\delta.$$

For $s_0>c_0$, set the derivative to zero and obtain

$$t_*=\log(1+f(s_0-c_0)/(lA))/\delta.$$

The derivative has at most one zero and eventually becomes negative for nonzero inputs. Otherwise take the left endpoint. Cap the time at the next event except after shutdown. Exact interval propagation removes step stability restrictions. Use log1p for small gradients. Near-equal states and thresholds remain sensitive to rounding.

## Why two coordinates matter

Group post-pulse states by bit mask of completed IDs. Legal suffixes depend only on that mask. The flow matrix M has nonnegative off-diagonals. For sufficiently large k, M+kI is entrywise nonnegative, so its exponential series times the positive factor exp(-kt) preserves componentwise order. Identical future pulses preserve it too. A hotter state in both coordinates therefore covers every future peak of a discarded state. Earlier maxima have already been recorded. Sort by decreasing surface and retain strictly increasing core records. A core-only record loses this guarantee.

For n pulses and P total generated candidates, sorting costs at most O(P log P). Paths and successor checks cost O(nP), storage O(nP + 2^n). P may grow factorially. The cap of eight keeps exhaustive comparisons practical.
